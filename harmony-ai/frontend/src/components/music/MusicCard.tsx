"use client";

import { useState } from "react";
import { Play, Pause, Trash2, Clock, Music, Volume2 } from "lucide-react";
import { cn, formatDate, formatDuration, GENRE_COLORS, GENRE_EMOJI, MOOD_EMOJI } from "@/lib/utils";
import type { MusicGeneration } from "@/types";
import { AudioPlayer } from "./AudioPlayer";

interface MusicCardProps {
  item: MusicGeneration;
  onDelete?: (id: number) => void;
}

export function MusicCard({ item, onDelete }: MusicCardProps) {
  const [expanded, setExpanded] = useState(false);
  const gradientClass = GENRE_COLORS[item.genre] ?? "from-slate-500 to-slate-600";
  const genreEmoji  = GENRE_EMOJI[item.genre]  ?? "🎵";
  const moodEmoji   = MOOD_EMOJI[item.mood]    ?? "✨";

  const isReady = item.status === "completed" && item.audio_url;

  return (
    <div className={cn(
      "glass rounded-2xl overflow-hidden border border-white/5 hover:border-white/10 transition-all duration-300 group",
      expanded && "border-white/10"
    )}>
      {/* Gradient header */}
      <div className={cn("h-1.5 w-full bg-gradient-to-r", gradientClass)} />

      <div className="p-5">
        {/* Title & status */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="min-w-0">
            <h3 className="font-display font-semibold text-white text-sm truncate">
              {item.title ?? `${item.genre} · ${item.mood}`}
            </h3>
            <p className="text-white/40 text-xs mt-0.5">{formatDate(item.created_at)}</p>
          </div>
          <StatusBadge status={item.status} />
        </div>

        {/* Prompt */}
        <p className="text-white/50 text-xs leading-relaxed line-clamp-2 mb-4">
          {item.prompt}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          <span className="px-2 py-0.5 rounded-md glass text-white/60 text-xs">
            {genreEmoji} {item.genre}
          </span>
          <span className="px-2 py-0.5 rounded-md glass text-white/60 text-xs">
            {moodEmoji} {item.mood}
          </span>
          {item.duration && (
            <span className="px-2 py-0.5 rounded-md glass text-white/60 text-xs flex items-center gap-1">
              <Clock size={9} />
              {formatDuration(item.duration)}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {isReady && (
            <button
              onClick={() => setExpanded(!expanded)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                expanded
                  ? "bg-neon-cyan/20 text-neon-cyan"
                  : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
              )}
            >
              {expanded ? <Pause size={12} /> : <Play size={12} />}
              {expanded ? "Close" : "Play"}
            </button>
          )}

          {item.status === "processing" && (
            <span className="flex items-center gap-1.5 text-xs text-aurora-400">
              <Volume2 size={12} className="animate-pulse" />
              Generating…
            </span>
          )}

          {item.status === "pending" && (
            <span className="flex items-center gap-1.5 text-xs text-white/40">
              <Music size={12} />
              Queued
            </span>
          )}

          {onDelete && (
            <button
              onClick={() => onDelete(item.id)}
              className="ml-auto p-1.5 rounded-lg text-white/20 hover:text-red-400 hover:bg-red-400/10 transition-all"
              aria-label="Delete"
            >
              <Trash2 size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Expanded player */}
      {expanded && isReady && (
        <div className="px-5 pb-5 border-t border-white/5 pt-4">
          <AudioPlayer src={item.audio_url!} title={item.title ?? undefined} />
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { label: string; className: string }> = {
    pending:    { label: "Queued",     className: "text-white/40 bg-white/5" },
    processing: { label: "Generating", className: "text-aurora-400 bg-aurora-400/10 animate-pulse" },
    completed:  { label: "Ready",      className: "text-neon-cyan bg-neon-cyan/10" },
    failed:     { label: "Failed",     className: "text-red-400 bg-red-400/10" },
  };
  const { label, className } = config[status] ?? config.pending;
  return (
    <span className={cn("px-2 py-0.5 rounded-md text-xs font-medium whitespace-nowrap", className)}>
      {label}
    </span>
  );
}
