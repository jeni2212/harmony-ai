// ─────────────────────────────────────────────
// Core domain types
// ─────────────────────────────────────────────

export type MusicStatus = "pending" | "processing" | "completed" | "failed";

export interface MusicGeneration {
  id: number;
  title: string | null;
  prompt: string;
  genre: string;
  mood: string;
  style: string | null;
  duration: number;
  audio_url: string | null;
  status: MusicStatus;
  error_message: string | null;
  created_at: string;
  updated_at: string;
}

// ─────────────────────────────────────────────
// API request / response types
// ─────────────────────────────────────────────

export interface GenerateMusicRequest {
  prompt: string;
  genre: string;
  mood: string;
  style?: string;
  duration: number;
  title?: string;
}

export interface GenerateResponse {
  success: boolean;
  message: string;
  data?: MusicGeneration;
}

export interface MusicListResponse {
  items: MusicGeneration[];
  total: number;
  page: number;
  page_size: number;
}

export interface MetaResponse {
  genres: string[];
  moods: string[];
  styles: string[];
}

// ─────────────────────────────────────────────
// UI-specific types
// ─────────────────────────────────────────────

export interface FilterState {
  genre: string;
  mood: string;
  search: string;
}

export interface PlayerState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
}

export type ToastType = "success" | "error" | "info" | "loading";
