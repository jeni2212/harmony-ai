import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { formatDistanceToNow } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  try {
    return formatDistanceToNow(new Date(dateString), { addSuffix: true });
  } catch {
    return dateString;
  }
}

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength) + "…";
}

export const GENRE_COLORS: Record<string, string> = {
  "Lo-fi":      "from-blue-500 to-indigo-600",
  "EDM":        "from-pink-500 to-purple-600",
  "Pop":        "from-rose-400 to-pink-600",
  "Rock":       "from-red-500 to-orange-600",
  "Classical":  "from-amber-400 to-yellow-600",
  "Jazz":       "from-orange-400 to-amber-600",
  "Hip-Hop":    "from-lime-400 to-green-600",
  "Tamil Folk": "from-yellow-400 to-orange-500",
  "Cinematic":  "from-sky-400 to-blue-600",
  "Ambient":    "from-teal-400 to-cyan-600",
};

export const GENRE_EMOJI: Record<string, string> = {
  "Lo-fi":      "🌙",
  "EDM":        "⚡",
  "Pop":        "🎤",
  "Rock":       "🎸",
  "Classical":  "🎻",
  "Jazz":       "🎷",
  "Hip-Hop":    "🎧",
  "Tamil Folk": "🥁",
  "Cinematic":  "🎬",
  "Ambient":    "🌊",
};

export const MOOD_EMOJI: Record<string, string> = {
  "Happy":       "😊",
  "Sad":         "😢",
  "Energetic":   "⚡",
  "Relaxing":    "🧘",
  "Epic":        "🔥",
  "Romantic":    "💖",
  "Motivational":"💪",
};
