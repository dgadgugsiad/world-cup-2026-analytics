"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { runMonteCarlo, type MonteCarloResult } from "@/lib/prediction/monte-carlo";
import {
  getPrecomputedMC,
  setPrecomputedMC,
  ensureInitialized,
  buildProgressionRows,
  getTopChampion,
  type ProgressionRow,
} from "@/lib/simulation/precomputed-mc";

interface UseElCapitanReturn {
  mc: MonteCarloResult;
  rows: ProgressionRow[];
  top: ReturnType<typeof getTopChampion>;
  simCount: number;
  isRunning: boolean;
  progress: number;
  rerun: (sims?: number) => void;
  lastUpdated: Date;
}

const AUTO_REFRESH_MS = 120_000; // 2 minutes

export function useElCapitan(): UseElCapitanReturn {
  const [mc, setMc] = useState<MonteCarloResult>(() => {
    const existing = getPrecomputedMC();
    if (existing.simulations > 0) return existing;
    const fresh = runMonteCarlo(50000);
    setPrecomputedMC(fresh);
    return fresh;
  });

  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const autoTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const rows = buildProgressionRows(mc);
  const top = getTopChampion(mc);

  const rerun = useCallback((sims = 100000) => {
    setIsRunning(true);
    setProgress(0);

    // Use requestAnimationFrame + chunked approach to avoid blocking UI
    const chunkSize = 5000;
    const chunks = Math.ceil(sims / chunkSize);
    let currentChunk = 0;

    // Aggregate results
    const aggregated: MonteCarloResult = {
      simulations: 0,
      championProbs: {},
      finalProbs: {},
      semifinalProbs: {},
      quarterfinalProbs: {},
      roundOf16Probs: {},
    };

    function mergeResults(partial: MonteCarloResult) {
      aggregated.simulations += partial.simulations;
      for (const key of ["championProbs", "finalProbs", "semifinalProbs", "quarterfinalProbs", "roundOf16Probs"] as const) {
        for (const [code, count] of Object.entries(partial[key])) {
          const existing = aggregated[key][code] ?? 0;
          aggregated[key][code] = existing + count * partial.simulations;
        }
      }
    }

    function normalizeProbs() {
      for (const key of ["championProbs", "finalProbs", "semifinalProbs", "quarterfinalProbs", "roundOf16Probs"] as const) {
        const obj: Record<string, number> = {};
        for (const [code, val] of Object.entries(aggregated[key])) {
          obj[code] = val / aggregated.simulations;
        }
        aggregated[key] = obj;
      }
    }

    function runChunk() {
      if (currentChunk >= chunks) {
        normalizeProbs();
        setMc(aggregated);
        setPrecomputedMC(aggregated);
        setIsRunning(false);
        setProgress(100);
        setLastUpdated(new Date());
        return;
      }

      const partial = runMonteCarlo(chunkSize);
      mergeResults(partial);
      currentChunk++;
      setProgress(Math.round((currentChunk / chunks) * 100));

      // Yield to UI thread
      requestAnimationFrame(runChunk);
    }

    requestAnimationFrame(runChunk);
  }, []);

  // Auto-refresh
  useEffect(() => {
    autoTimerRef.current = setInterval(() => {
      rerun(50000);
    }, AUTO_REFRESH_MS);
    return () => {
      if (autoTimerRef.current) clearInterval(autoTimerRef.current);
    };
  }, [rerun]);

  return {
    mc,
    rows,
    top,
    simCount: mc.simulations,
    isRunning,
    progress,
    rerun,
    lastUpdated,
  };
}
