"""
MusicGen AI Service
Handles music generation using facebook/musicgen-small via transformers
Falls back to a demo sine-wave audio if model unavailable (for testing/demo)
"""

import io
import logging
import math
import os
import struct
import uuid
import wave
from typing import Optional

logger = logging.getLogger(__name__)

# Lazy-load heavy dependencies
_model = None
_processor = None
_torch = None
_scipy = None


def _load_model():
    """Lazy-load MusicGen model."""
    global _model, _processor, _torch

    if _model is not None:
        return True

    try:
        import torch
        from transformers import AutoProcessor, MusicgenForConditionalGeneration

        _torch = torch

        logger.info("Loading MusicGen model (facebook/musicgen-small)...")
        _processor = AutoProcessor.from_pretrained("facebook/musicgen-small")
        _model = MusicgenForConditionalGeneration.from_pretrained("facebook/musicgen-small")

        if torch.cuda.is_available():
            _model = _model.to("cuda")
            logger.info("✅ MusicGen model loaded on CUDA")
        else:
            logger.info("✅ MusicGen model loaded on CPU")

        return True

    except Exception as e:
        logger.warning(f"⚠️  Could not load MusicGen model: {e}")
        logger.info("📻 Falling back to demo audio generation")
        return False


def _build_prompt(prompt: str, genre: str, mood: str, style: Optional[str] = None) -> str:
    """Build a rich text prompt for MusicGen."""
    parts = [prompt.strip()]

    if genre:
        parts.append(f"{genre} music")
    if mood:
        parts.append(f"{mood.lower()} mood")
    if style:
        parts.append(f"{style.lower()} style")

    return ", ".join(parts)


def _generate_demo_wav(duration: int, genre: str, mood: str) -> bytes:
    """
    Generate a simple demo WAV file using pure Python (no external deps).
    Creates a layered sine-wave track that varies by genre/mood.
    """
    sample_rate = 44100
    num_samples = sample_rate * duration

    # Pick base frequency and harmonics based on genre
    genre_params = {
        "Lo-fi": (220, [1, 0.5, 0.25], 0.3),
        "EDM": (440, [1, 0.8, 0.6, 0.4], 0.6),
        "Pop": (330, [1, 0.6, 0.3], 0.5),
        "Rock": (110, [1, 0.9, 0.7, 0.5], 0.7),
        "Classical": (261, [1, 0.4, 0.2, 0.1], 0.4),
        "Jazz": (293, [1, 0.5, 0.35, 0.2], 0.45),
        "Hip-Hop": (87, [1, 0.8, 0.5], 0.65),
        "Tamil Folk": (240, [1, 0.6, 0.4, 0.2], 0.5),
        "Cinematic": (196, [1, 0.7, 0.5, 0.3, 0.1], 0.55),
        "Ambient": (174, [1, 0.3, 0.15], 0.25),
    }

    base_freq, harmonics, amp = genre_params.get(genre, (261, [1, 0.5], 0.4))

    # Mood affects tempo/variation
    mood_tremolo = {
        "Happy": 6.0, "Sad": 2.0, "Energetic": 10.0,
        "Relaxing": 1.5, "Epic": 4.0, "Romantic": 3.0, "Motivational": 8.0,
    }
    tremolo_rate = mood_tremolo.get(mood, 4.0)

    samples = []
    for i in range(num_samples):
        t = i / sample_rate

        # Envelope: fade in/out
        fade = min(t / 0.5, 1.0, (duration - t) / 0.5)

        # Tremolo modulation
        tremolo = 1.0 + 0.1 * math.sin(2 * math.pi * tremolo_rate * t)

        # Sum harmonics
        sample = 0.0
        for h_idx, h_amp in enumerate(harmonics):
            freq = base_freq * (h_idx + 1)
            sample += h_amp * math.sin(2 * math.pi * freq * t)

        # Normalize and apply envelope + tremolo
        sample = (sample / len(harmonics)) * amp * fade * tremolo

        # Clamp and convert to 16-bit PCM
        sample = max(-1.0, min(1.0, sample))
        samples.append(int(sample * 32767))

    # Pack as WAV
    buf = io.BytesIO()
    with wave.open(buf, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        packed = struct.pack(f"<{num_samples}h", *samples)
        wf.writeframes(packed)

    return buf.getvalue()


async def generate_music(
    prompt: str,
    genre: str,
    mood: str,
    style: Optional[str],
    duration: int,
    output_dir: str = "static/audio",
) -> str:
    """
    Generate music from a text prompt.
    Returns the filename of the generated audio file.
    """
    os.makedirs(output_dir, exist_ok=True)
    filename = f"{uuid.uuid4().hex}.wav"
    filepath = os.path.join(output_dir, filename)

    model_loaded = _load_model()

    if model_loaded and _model is not None:
        # ── Real MusicGen generation ──────────────────────────────────────
        try:
            import scipy.io.wavfile as wavfile

            full_prompt = _build_prompt(prompt, genre, mood, style)
            logger.info(f"Generating music with prompt: {full_prompt}")

            inputs = _processor(
                text=[full_prompt],
                padding=True,
                return_tensors="pt",
            )

            if _torch.cuda.is_available():
                inputs = {k: v.to("cuda") for k, v in inputs.items()}

            # Tokens ≈ 50 per second for musicgen-small
            max_tokens = int(duration * 50)

            audio_values = _model.generate(
                **inputs,
                max_new_tokens=max_tokens,
                do_sample=True,
                guidance_scale=3.0,
            )

            sampling_rate = _model.config.audio_encoder.sampling_rate
            audio_data = audio_values[0, 0].cpu().numpy()

            wavfile.write(filepath, rate=sampling_rate, data=audio_data)
            logger.info(f"✅ Music generated: {filename}")

        except Exception as e:
            logger.error(f"MusicGen generation failed: {e}")
            # Fall through to demo
            wav_bytes = _generate_demo_wav(duration, genre, mood)
            with open(filepath, "wb") as f:
                f.write(wav_bytes)
            logger.info(f"📻 Demo audio saved: {filename}")
    else:
        # ── Demo audio generation ─────────────────────────────────────────
        logger.info(f"Generating demo audio for genre={genre}, mood={mood}, duration={duration}s")
        wav_bytes = _generate_demo_wav(duration, genre, mood)
        with open(filepath, "wb") as f:
            f.write(wav_bytes)
        logger.info(f"📻 Demo audio saved: {filename}")

    return filename
