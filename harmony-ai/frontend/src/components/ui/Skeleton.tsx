import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div className={cn("shimmer-bg rounded-lg", className)} />
  );
}

export function MusicCardSkeleton() {
  return (
    <div className="glass rounded-2xl overflow-hidden border border-white/5">
      <div className="h-1.5 w-full shimmer-bg" />
      <div className="p-5 space-y-3">
        <div className="flex justify-between">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-14" />
        </div>
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-3/4" />
        <div className="flex gap-2">
          <Skeleton className="h-6 w-20 rounded-md" />
          <Skeleton className="h-6 w-20 rounded-md" />
          <Skeleton className="h-6 w-14 rounded-md" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-7 w-16 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export function GenerationLoadingSkeleton() {
  return (
    <div className="glass-strong rounded-2xl p-8 neon-border flex flex-col items-center gap-6">
      {/* Animated waveform */}
      <div className="flex items-end gap-1 h-16">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="waveform-bar"
            style={{
              height: `${20 + Math.sin(i * 0.8) * 20}px`,
              animationDelay: `${i * 0.08}s`,
            }}
          />
        ))}
      </div>

      <div className="text-center">
        <p className="font-display font-semibold text-white text-lg">
          Composing Your Track…
        </p>
        <p className="text-white/40 text-sm mt-1">
          AI is generating your music. This takes 10–30 seconds.
        </p>
      </div>

      {/* Progress indicator */}
      <div className="w-full max-w-xs h-1 bg-white/5 rounded-full overflow-hidden">
        <div className="h-full w-1/3 bg-gradient-to-r from-neon-cyan to-aurora-500 rounded-full shimmer-bg animate-pulse" />
      </div>
    </div>
  );
}
