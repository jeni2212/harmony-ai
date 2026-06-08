/**
 * Harmony AI API Client
 * Centralized API calls using fetch (Next.js native)
 */

import type {
  GenerateMusicRequest,
  GenerateResponse,
  MetaResponse,
  MusicGeneration,
  MusicListResponse,
} from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api";

// ─────────────────────────────────────────────
// Base fetch wrapper
// ─────────────────────────────────────────────

async function apiFetch<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const url = `${API_URL}${path}`;

  const res = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  });

  if (!res.ok) {
    let message = `HTTP ${res.status}`;
    try {
      const err = await res.json();
      message = err.detail ?? err.message ?? message;
    } catch {
      // ignore parse error
    }
    throw new Error(message);
  }

  return res.json() as Promise<T>;
}

// ─────────────────────────────────────────────
// Music API
// ─────────────────────────────────────────────

export const musicApi = {
  /** Fetch supported genres, moods, and styles */
  getMeta: () => apiFetch<MetaResponse>("/meta"),

  /** Submit a generation request (runs in background) */
  generate: (data: GenerateMusicRequest) =>
    apiFetch<GenerateResponse>("/generate", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  /** Poll a single generation by id */
  getById: (id: number) => apiFetch<MusicGeneration>(`/music/${id}`),

  /** Paginated history */
  getHistory: (params?: {
    page?: number;
    page_size?: number;
    genre?: string;
    mood?: string;
    search?: string;
  }) => {
    const qs = new URLSearchParams();
    if (params?.page)      qs.set("page", String(params.page));
    if (params?.page_size) qs.set("page_size", String(params.page_size));
    if (params?.genre)     qs.set("genre", params.genre);
    if (params?.mood)      qs.set("mood", params.mood);
    if (params?.search)    qs.set("search", params.search);

    return apiFetch<MusicListResponse>(`/history?${qs.toString()}`);
  },

  /** Delete a generation */
  delete: (id: number) =>
    apiFetch<{ success: boolean; message: string }>(`/music/${id}`, {
      method: "DELETE",
    }),
};

export default musicApi;
