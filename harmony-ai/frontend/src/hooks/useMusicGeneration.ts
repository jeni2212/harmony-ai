"use client";

import { useCallback, useRef, useState } from "react";
import toast from "react-hot-toast";
import musicApi from "@/lib/api";
import type { GenerateMusicRequest, MusicGeneration } from "@/types";

const POLL_INTERVAL = 2000; // ms
const MAX_POLLS = 90;       // 3 minutes

export function useMusicGeneration() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<MusicGeneration | null>(null);
  const [error, setError] = useState<string | null>(null);
  const pollRef = useRef<NodeJS.Timeout | null>(null);
  const pollCount = useRef(0);

  const stopPolling = useCallback(() => {
    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }
  }, []);

  const pollStatus = useCallback(
    (id: number) => {
      pollCount.current = 0;

      pollRef.current = setInterval(async () => {
        pollCount.current++;

        if (pollCount.current > MAX_POLLS) {
          stopPolling();
          setIsGenerating(false);
          setError("Generation timed out. Please try again.");
          toast.error("Generation timed out");
          return;
        }

        try {
          const updated = await musicApi.getById(id);
          setResult(updated);

          if (updated.status === "completed") {
            stopPolling();
            setIsGenerating(false);
            toast.success("🎵 Music generated successfully!");
          } else if (updated.status === "failed") {
            stopPolling();
            setIsGenerating(false);
            const msg = updated.error_message ?? "Generation failed";
            setError(msg);
            toast.error(msg);
          }
        } catch (err) {
          console.error("Poll error:", err);
        }
      }, POLL_INTERVAL);
    },
    [stopPolling]
  );

  const generate = useCallback(
    async (request: GenerateMusicRequest) => {
      stopPolling();
      setIsGenerating(true);
      setResult(null);
      setError(null);

      try {
        const response = await musicApi.generate(request);

        if (!response.success || !response.data) {
          throw new Error(response.message ?? "Failed to start generation");
        }

        setResult(response.data);
        toast.loading("Generating your music...", { id: "generate" });
        pollStatus(response.data.id);
      } catch (err) {
        setIsGenerating(false);
        const msg = err instanceof Error ? err.message : "Unknown error";
        setError(msg);
        toast.error(msg);
      }
    },
    [pollStatus, stopPolling]
  );

  const reset = useCallback(() => {
    stopPolling();
    setIsGenerating(false);
    setResult(null);
    setError(null);
    toast.dismiss("generate");
  }, [stopPolling]);

  return { generate, isGenerating, result, error, reset };
}
