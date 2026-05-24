"use client";

import { useQuery } from "@tanstack/react-query";
import type { Prediction } from "@/types";

async function fetchPrediction(matchId: string): Promise<Prediction> {
  const res = await fetch(`/api/predictions?matchId=${matchId}`);
  if (!res.ok) throw new Error("Failed to fetch prediction");
  return res.json();
}

export function usePrediction(matchId: string | null) {
  return useQuery({
    queryKey: ["prediction", matchId],
    queryFn: () => fetchPrediction(matchId!),
    enabled: !!matchId,
    staleTime: 5 * 60 * 1000,
    refetchInterval: 5 * 60 * 1000,
  });
}
