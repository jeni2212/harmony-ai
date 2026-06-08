"use client";

import { useAudioPlayer } from "@/hooks/useAudioPlayer";
import { cn, formatDuration } from "@/lib/utils";
import {
  Play, Pause, Volume2, VolumeX,
  Download, Loader2,
} from "lucide-react";

interface AudioPlayerProps {
  src: string;
  title?: string;
  className?: string;
}

export function AudioPlayer({ src, title, className }: AudioPlayerProps) {
  const {
    isPlaying, currentTime, duration,
    volume, isLoading, togglePlay, seek, changeVolume,
  } = useAudioPlayer(src);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    seek(pct * duration);
  };

  const handleDownload = async () => {
    const a = document.createElement("a");
    a.href = src;
    a.download = `${title ?? "harmony-ai-track"}.wav`;
    a.click();
  };

  return (
    <div className={cn("glass-strong rounded-2xl p-5 neon-border", className)}>
      {/* Title */}
      {title && (
        <p className="text-white/70 text-sm font-medium mb-4 truncate font-display">{title}</p>
      )}

      {/* Waveform visualizer */}
      <div className="flex items-end justify-center gap-1 h-10 mb-4">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "waveform-bar",
              isPlaying ? "" : "opacity-30",
              i < Math.round(progress / 5) ? "bg-gradient-to-t from-neon-cyan to-aurora-400" : "bg-white/20"
            )}
            style={{
              height: `${20 + Math.sin(i * 0.8) * 15 + Math.cos(i * 1.2) * 10}px`,
              animationDelay: `${i * 0.05}s`,
              animationPlayState: isPlaying ? "running" : "paused",
            }}
          />
        ))}
      </div>

      {/* Progress bar */}
      <div
        className="h-1.5 bg-white/10 rounded-full mb-3 cursor-pointer group"
        onClick={handleSeek}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-aurora-500 relative transition-all"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>

      {/* Time */}
      <div className="flex justify-between text-white/30 text-xs mb-4 font-mono">
        <span>{formatDuration(Math.floor(currentTime))}</span>
        <span>{duration ? formatDuration(Math.floor(duration)) : "--:--"}</span>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        {/* Play/Pause */}
        <button
          onClick={togglePlay}
          disabled={isLoading}
          className="w-11 h-11 rounded-full bg-gradient-to-br from-aurora-500 to-neon-purple flex items-center justify-center hover:opacity-90 transition-opacity shadow-lg shadow-aurora-500/30 disabled:opacity-50"
        >
          {isLoading ? (
            <Loader2 size={18} className="animate-spin text-white" />
          ) : isPlaying ? (
            <Pause size={18} className="text-white" />
          ) : (
            <Play size={18} className="text-white translate-x-0.5" />
          )}
        </button>

        {/* Volume */}
        <div className="flex items-center gap-2 flex-1 mx-4">
          <button
            onClick={() => changeVolume(volume > 0 ? 0 : 0.8)}
            className="text-white/40 hover:text-white transition-colors"
          >
            {volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => changeVolume(parseFloat(e.target.value))}
            className="flex-1 accent-neon-cyan"
          />
        </div>

        {/* Download */}
        <button
          onClick={handleDownload}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg glass text-white/60 hover:text-white hover:bg-white/8 transition-all text-xs"
        >
          <Download size={13} />
          WAV
        </button>
      </div>
    </div>
  );
}
