"use client";

import { useCallback, useEffect, useState } from "react";
import { Search, SlidersHorizontal, Library, RefreshCw, X } from "lucide-react";
import toast from "react-hot-toast";
import musicApi from "@/lib/api";
import { MusicCard } from "@/components/music/MusicCard";
import { MusicCardSkeleton } from "@/components/ui/Skeleton";
import { cn, GENRE_EMOJI, MOOD_EMOJI } from "@/lib/utils";
import type { MusicGeneration } from "@/types";

const GENRES = ["All","Lo-fi","EDM","Pop","Rock","Classical","Jazz","Hip-Hop","Tamil Folk","Cinematic","Ambient"];
const MOODS  = ["All","Happy","Sad","Energetic","Relaxing","Epic","Romantic","Motivational"];

export default function LibraryPage() {
  const [items, setItems]     = useState<MusicGeneration[]>([]);
  const [total, setTotal]     = useState(0);
  const [page,  setPage]      = useState(1);
  const [loading, setLoading] = useState(true);
  const [search, setSearch]   = useState("");
  const [genre,  setGenre]    = useState("All");
  const [mood,   setMood]     = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  const PAGE_SIZE = 12;

  const fetchItems = useCallback(async (pg: number = 1, reset = false) => {
    setLoading(true);
    try {
      const res = await musicApi.getHistory({
        page: pg,
        page_size: PAGE_SIZE,
        genre:  genre  !== "All" ? genre  : undefined,
        mood:   mood   !== "All" ? mood   : undefined,
        search: search || undefined,
      });
      setItems(prev => reset ? res.items : [...prev, ...res.items]);
      setTotal(res.total);
      setPage(pg);
    } catch {
      toast.error("Failed to load library");
    } finally {
      setLoading(false);
    }
  }, [genre, mood, search]);

  useEffect(() => {
    fetchItems(1, true);
  }, [fetchItems]);

  const handleDelete = async (id: number) => {
    try {
      await musicApi.delete(id);
      setItems(prev => prev.filter(i => i.id !== id));
      setTotal(t => t - 1);
      toast.success("Track deleted");
    } catch {
      toast.error("Failed to delete track");
    }
  };

  const hasMore = items.length < total;

  const activeFilters = [
    genre !== "All" && genre,
    mood  !== "All" && mood,
  ].filter(Boolean);

  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-8 gap-4 flex-wrap">
          <div>
            <h1 className="font-display font-800 text-3xl sm:text-4xl text-white mb-1 flex items-center gap-3">
              <Library size={28} className="text-aurora-400" />
              Music Library
            </h1>
            <p className="text-white/40 text-sm">
              {total > 0 ? `${total} generation${total !== 1 ? "s" : ""}` : "No generations yet"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => fetchItems(1, true)}
              className="p-2 rounded-xl glass text-white/40 hover:text-white border border-white/5 hover:border-white/15 transition-all"
              aria-label="Refresh"
            >
              <RefreshCw size={15} />
            </button>
          </div>
        </div>

        {/* Search & filters */}
        <div className="glass-strong rounded-2xl p-4 mb-6 border border-white/8">
          <div className="flex gap-3 flex-wrap">
            {/* Search */}
            <div className="flex-1 min-w-[180px] flex items-center gap-2 bg-white/5 rounded-xl px-3 py-2.5">
              <Search size={14} className="text-white/30 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search prompts, titles…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent text-white text-sm outline-none placeholder:text-white/20 flex-1"
              />
              {search && (
                <button onClick={() => setSearch("")} className="text-white/30 hover:text-white/70">
                  <X size={12} />
                </button>
              )}
            </div>

            {/* Filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                "flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm transition-all",
                showFilters || activeFilters.length
                  ? "bg-aurora-600/20 text-aurora-400 border border-aurora-400/20"
                  : "glass text-white/50 hover:text-white border border-white/5"
              )}
            >
              <SlidersHorizontal size={14} />
              Filters
              {activeFilters.length > 0 && (
                <span className="w-4 h-4 rounded-full bg-aurora-500 text-white text-[10px] flex items-center justify-center">
                  {activeFilters.length}
                </span>
              )}
            </button>
          </div>

          {/* Expanded filters */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Genre filter */}
              <div>
                <p className="text-white/40 text-xs mb-2 font-medium uppercase tracking-wider">Genre</p>
                <div className="flex flex-wrap gap-1.5">
                  {GENRES.map((g) => (
                    <button
                      key={g}
                      onClick={() => setGenre(g)}
                      className={cn(
                        "px-2.5 py-1 rounded-lg text-xs transition-all",
                        genre === g
                          ? "bg-aurora-500/20 text-aurora-300 border border-aurora-400/30"
                          : "glass text-white/40 hover:text-white/70 border border-white/5"
                      )}
                    >
                      {g === "All" ? g : `${GENRE_EMOJI[g] ?? ""} ${g}`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mood filter */}
              <div>
                <p className="text-white/40 text-xs mb-2 font-medium uppercase tracking-wider">Mood</p>
                <div className="flex flex-wrap gap-1.5">
                  {MOODS.map((m) => (
                    <button
                      key={m}
                      onClick={() => setMood(m)}
                      className={cn(
                        "px-2.5 py-1 rounded-lg text-xs transition-all",
                        mood === m
                          ? "bg-neon-purple/20 text-neon-purple border border-neon-purple/30"
                          : "glass text-white/40 hover:text-white/70 border border-white/5"
                      )}
                    >
                      {m === "All" ? m : `${MOOD_EMOJI[m] ?? ""} ${m}`}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Active filter chips */}
          {activeFilters.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {activeFilters.map((f) => (
                <span key={f as string} className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-aurora-500/15 text-aurora-300 text-xs border border-aurora-400/20">
                  {f as string}
                  <button onClick={() => { if (genre === f) setGenre("All"); if (mood === f) setMood("All"); }}>
                    <X size={10} />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Grid */}
        {loading && items.length === 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <MusicCardSkeleton key={i} />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="glass rounded-2xl p-16 text-center border border-white/5">
            <Library size={40} className="text-white/15 mx-auto mb-4" />
            <p className="font-display font-semibold text-white/30 text-lg mb-1">
              No tracks found
            </p>
            <p className="text-white/20 text-sm">
              {search || activeFilters.length ? "Try adjusting your filters" : "Generate your first track!"}
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {items.map((item) => (
                <MusicCard key={item.id} item={item} onDelete={handleDelete} />
              ))}
            </div>

            {/* Load more */}
            {hasMore && (
              <div className="flex justify-center mt-8">
                <button
                  onClick={() => fetchItems(page + 1)}
                  disabled={loading}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl glass text-white/60 hover:text-white text-sm transition-all border border-white/5 hover:border-white/15 disabled:opacity-40"
                >
                  {loading ? (
                    <RefreshCw size={13} className="animate-spin" />
                  ) : null}
                  Load More ({total - items.length} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
