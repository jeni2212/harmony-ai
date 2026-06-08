"use client";

import { useEffect, useState } from "react";
import { Wand2, Copy, RotateCcw, ChevronDown, Sparkles } from "lucide-react";
import toast from "react-hot-toast";
import { useMusicGeneration } from "@/hooks/useMusicGeneration";
import { AudioPlayer } from "@/components/music/AudioPlayer";
import { GenerationLoadingSkeleton } from "@/components/ui/Skeleton";
import { cn, GENRE_EMOJI, MOOD_EMOJI } from "@/lib/utils";
import musicApi from "@/lib/api";

const GENRES = ["Lo-fi","EDM","Pop","Rock","Classical","Jazz","Hip-Hop","Tamil Folk","Cinematic","Ambient"];
const MOODS  = ["Happy","Sad","Energetic","Relaxing","Epic","Romantic","Motivational"];
const STYLES = ["Acoustic","Electronic","Orchestral","Experimental","Fusion","Traditional","Modern"];

const PROMPT_SUGGESTIONS = [
  "A dreamy lo-fi beat with soft piano, vinyl crackle and gentle rain",
  "Epic orchestral cinematic track for an action movie climax",
  "Upbeat Tamil folk song with traditional drums and bright strings",
  "Chill ambient pad with slow evolving textures and deep bass",
  "High-energy EDM drop with heavy synths and fast drums",
];

export default function GeneratePage() {
  const { generate, isGenerating, result, error, reset } = useMusicGeneration();

  const [prompt, setPrompt]   = useState("");
  const [genre,  setGenre]    = useState("Lo-fi");
  const [mood,   setMood]     = useState("Relaxing");
  const [style,  setStyle]    = useState("Acoustic");
  const [duration, setDuration] = useState(10);
  const [title,  setTitle]    = useState("");

  // Dismiss loading toast when done
  useEffect(() => {
    if (result?.status === "completed" || result?.status === "failed") {
      toast.dismiss("generate");
    }
  }, [result?.status]);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a prompt");
      return;
    }
    await generate({ prompt, genre, mood, style, duration, title: title || undefined });
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(prompt);
    toast.success("Prompt copied!");
  };

  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-neon-purple/20 text-neon-purple text-xs font-medium mb-5">
            <Sparkles size={11} />
            AI Music Generation
          </div>
          <h1 className="font-display font-800 text-4xl sm:text-5xl text-white mb-3">
            Generate Your Track
          </h1>
          <p className="text-white/40 max-w-lg mx-auto">
            Describe the music you want and let AI compose it for you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* ── Left: Form ── */}
          <div className="lg:col-span-3 space-y-5">

            {/* Prompt */}
            <div className="glass-strong rounded-2xl p-5 border border-white/8">
              <label className="text-white/60 text-xs font-medium uppercase tracking-wider block mb-3">
                Describe Your Music *
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="A peaceful lo-fi beat with soft piano, gentle rain, and warm vinyl crackle…"
                rows={4}
                maxLength={500}
                className="w-full bg-transparent text-white placeholder:text-white/20 text-sm resize-none outline-none leading-relaxed"
              />
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
                <span className="text-white/20 text-xs">{prompt.length}/500</span>
                <button
                  onClick={handleCopyPrompt}
                  className="flex items-center gap-1.5 text-white/30 hover:text-white/70 text-xs transition-colors"
                >
                  <Copy size={11} />
                  Copy
                </button>
              </div>
            </div>

            {/* Suggestions */}
            <div>
              <p className="text-white/30 text-xs mb-2">Try a suggestion:</p>
              <div className="flex flex-wrap gap-2">
                {PROMPT_SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => setPrompt(s)}
                    className="px-2.5 py-1.5 rounded-lg glass text-white/40 hover:text-white/70 text-xs border border-white/5 hover:border-white/15 transition-all text-left line-clamp-1 max-w-[220px]"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Title (optional) */}
            <div className="glass rounded-2xl p-5 border border-white/5">
              <label className="text-white/60 text-xs font-medium uppercase tracking-wider block mb-3">
                Track Title (optional)
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="My Awesome Track"
                maxLength={255}
                className="w-full bg-transparent text-white placeholder:text-white/20 text-sm outline-none"
              />
            </div>

            {/* Genre + Mood grid */}
            <div className="grid grid-cols-2 gap-4">
              <SelectField label="Genre" value={genre} onChange={setGenre}
                options={GENRES} emoji={GENRE_EMOJI} />
              <SelectField label="Mood" value={mood} onChange={setMood}
                options={MOODS} emoji={MOOD_EMOJI} />
            </div>

            {/* Style */}
            <SelectField label="Style" value={style} onChange={setStyle} options={STYLES} />

            {/* Duration */}
            <div className="glass rounded-2xl p-5 border border-white/5">
              <label className="text-white/60 text-xs font-medium uppercase tracking-wider block mb-3">
                Duration: <span className="text-white">{duration}s</span>
              </label>
              <input
                type="range"
                min={5}
                max={30}
                step={5}
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-white/20 text-xs mt-1">
                <span>5s</span>
                <span>30s</span>
              </div>
            </div>

            {/* Generate */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className={cn(
                "w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl font-display font-700 text-base transition-all",
                isGenerating || !prompt.trim()
                  ? "bg-white/5 text-white/20 cursor-not-allowed"
                  : "bg-gradient-to-r from-aurora-600 to-neon-purple text-white hover:opacity-90 shadow-2xl shadow-aurora-600/30"
              )}
            >
              {isGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Generating…
                </>
              ) : (
                <>
                  <Wand2 size={17} />
                  Generate Music
                </>
              )}
            </button>
          </div>

          {/* ── Right: Output ── */}
          <div className="lg:col-span-2">
            <div className="sticky top-24">
              {isGenerating && !result?.audio_url && (
                <GenerationLoadingSkeleton />
              )}

              {result?.status === "completed" && result.audio_url && (
                <div className="space-y-4 animate-slide-up">
                  <AudioPlayer
                    src={result.audio_url}
                    title={result.title ?? undefined}
                  />
                  <button
                    onClick={reset}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl glass text-white/50 hover:text-white text-sm transition-all border border-white/5"
                  >
                    <RotateCcw size={13} />
                    Generate Another
                  </button>
                </div>
              )}

              {result?.status === "failed" && (
                <div className="glass-strong rounded-2xl p-6 border border-red-500/20 text-center">
                  <p className="text-red-400 text-sm font-medium mb-1">Generation Failed</p>
                  <p className="text-white/30 text-xs mb-4">{result.error_message ?? error}</p>
                  <button onClick={reset}
                    className="px-4 py-2 rounded-xl glass text-white/60 hover:text-white text-sm transition-all">
                    <RotateCcw size={13} className="inline mr-1.5" />
                    Try Again
                  </button>
                </div>
              )}

              {!isGenerating && !result && (
                <div className="glass rounded-2xl p-8 border border-white/5 text-center">
                  <div className="flex justify-center items-end gap-1 h-12 mb-5 opacity-30">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <div key={i} className="waveform-bar"
                        style={{ height: `${15 + Math.sin(i * 0.9) * 15}px`, animationPlayState: "paused" }} />
                    ))}
                  </div>
                  <p className="font-display font-semibold text-white/30 text-sm">
                    Your music will appear here
                  </p>
                  <p className="text-white/20 text-xs mt-1">
                    Fill in the form and hit Generate
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// SelectField helper component
// ─────────────────────────────────────────────

function SelectField({
  label, value, onChange, options, emoji,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  emoji?: Record<string, string>;
}) {
  return (
    <div className="glass rounded-2xl p-5 border border-white/5">
      <label className="text-white/60 text-xs font-medium uppercase tracking-wider block mb-3">
        {label}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent text-white text-sm outline-none appearance-none pr-6 cursor-pointer"
        >
          {options.map((o) => (
            <option key={o} value={o} className="bg-void-800 text-white">
              {emoji?.[o] ? `${emoji[o]} ${o}` : o}
            </option>
          ))}
        </select>
        <ChevronDown size={13} className="absolute right-0 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" />
      </div>
    </div>
  );
}
