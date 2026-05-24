"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import type { MatchStats, MatchEvent } from "@/types/match";

interface LiveDemoState {
  minute: number;
  homeScore: number;
  awayScore: number;
  stats: MatchStats;
  events: MatchEvent[];
  isRunning: boolean;
  period: "1H" | "HT" | "2H" | "FT" | string;
}

function createInitialStats(): MatchStats {
  return {
    id: "live-demo",
    match_id: "live-demo",
    home_possession: 48,
    away_possession: 52,
    home_shots: 3,
    away_shots: 4,
    home_shots_on_target: 1,
    away_shots_on_target: 2,
    home_corners: 2,
    away_corners: 3,
    home_fouls: 5,
    away_fouls: 4,
    home_yellow_cards: 0,
    away_yellow_cards: 1,
    home_red_cards: 0,
    away_red_cards: 0,
    home_xg: 0.3,
    away_xg: 0.5,
    home_pass_accuracy: 82,
    away_pass_accuracy: 85,
    updated_at: new Date().toISOString(),
  };
}

const PLAYER_NAMES = {
  home: ["Gimenez", "Lozano", "Vega", "Alvarez", "Chavez", "Pineda", "Ochoa", "Montes", "Vasquez", "Arteaga", "Sanchez"],
  away: ["Foster", "Tau", "Zwane", "Mokoena", "Lorch", "Hlongwane", "Williams", "Xulu", "Sibisi", "Modiba", "Morena"],
};

function randomEvent(matchId: string, minute: number, homeTeamId: string, awayTeamId: string): MatchEvent | null {
  const rand = Math.random();
  const isHome = Math.random() < 0.55;

  if (rand < 0.08) {
    return {
      id: `evt-${Date.now()}`,
      match_id: matchId,
      type: "goal",
      minute,
      extra_minute: null,
      team_id: isHome ? homeTeamId : awayTeamId,
      player_id: null,
      player_name: isHome
        ? PLAYER_NAMES.home[Math.floor(Math.random() * PLAYER_NAMES.home.length)]
        : PLAYER_NAMES.away[Math.floor(Math.random() * PLAYER_NAMES.away.length)],
      assist_player_id: null,
      assist_player_name: Math.random() < 0.6
        ? (isHome
          ? PLAYER_NAMES.home[Math.floor(Math.random() * PLAYER_NAMES.home.length)]
          : PLAYER_NAMES.away[Math.floor(Math.random() * PLAYER_NAMES.away.length)])
        : null,
      detail: null,
      created_at: new Date().toISOString(),
    };
  }

  if (rand < 0.15) {
    return {
      id: `evt-${Date.now()}`,
      match_id: matchId,
      type: "yellow_card",
      minute,
      extra_minute: null,
      team_id: isHome ? homeTeamId : awayTeamId,
      player_id: null,
      player_name: isHome
        ? PLAYER_NAMES.home[Math.floor(Math.random() * PLAYER_NAMES.home.length)]
        : PLAYER_NAMES.away[Math.floor(Math.random() * PLAYER_NAMES.away.length)],
      assist_player_id: null,
      assist_player_name: null,
      detail: "Foul",
      created_at: new Date().toISOString(),
    };
  }

  if (rand < 0.18) {
    return {
      id: `evt-${Date.now()}`,
      match_id: matchId,
      type: "substitution",
      minute,
      extra_minute: null,
      team_id: isHome ? homeTeamId : awayTeamId,
      player_id: null,
      player_name: isHome
        ? PLAYER_NAMES.home[Math.floor(Math.random() * PLAYER_NAMES.home.length)]
        : PLAYER_NAMES.away[Math.floor(Math.random() * PLAYER_NAMES.away.length)],
      assist_player_id: null,
      assist_player_name: null,
      detail: "Tactical",
      created_at: new Date().toISOString(),
    };
  }

  return null;
}

export function useLiveDemo(matchId: string, homeTeamId: string, awayTeamId: string, initialMinute = 0) {
  const [state, setState] = useState<LiveDemoState>({
    minute: initialMinute,
    homeScore: 0,
    awayScore: 0,
    stats: createInitialStats(),
    events: [],
    isRunning: false,
    period: initialMinute >= 45 ? "2H" : "1H",
  });

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const tick = useCallback(() => {
    setState((prev) => {
      if (!prev.isRunning) return prev;
      if (prev.period === "FT") return { ...prev, isRunning: false };

      let nextMinute = prev.minute + 1;
      let nextPeriod = prev.period;

      if (nextMinute === 45 && prev.period === "1H") {
        nextPeriod = "HT";
      } else if (nextMinute === 46 && prev.period === "HT") {
        nextPeriod = "2H";
      } else if (nextMinute >= 90) {
        nextPeriod = "FT";
        nextMinute = 90;
      }

      const event = randomEvent(matchId, nextMinute, homeTeamId, awayTeamId);
      const newEvents = event ? [...prev.events, event] : prev.events;

      let { homeScore, awayScore } = prev;
      if (event?.type === "goal" || event?.type === "penalty_goal") {
        if (event.team_id === homeTeamId) homeScore++;
        else awayScore++;
      }
      if (event?.type === "own_goal") {
        if (event.team_id === homeTeamId) awayScore++;
        else homeScore++;
      }

      const stats = { ...prev.stats };
      stats.home_shots = (stats.home_shots ?? 0) + Math.random() < 0.4 ? 1 : 0;
      stats.away_shots = (stats.away_shots ?? 0) + Math.random() < 0.35 ? 1 : 0;
      stats.home_shots_on_target = (stats.home_shots_on_target ?? 0) + (event?.type === "goal" && event.team_id === homeTeamId ? 1 : 0);
      stats.away_shots_on_target = (stats.away_shots_on_target ?? 0) + (event?.type === "goal" && event.team_id === awayTeamId ? 1 : 0);
      stats.home_xg = (stats.home_xg ?? 0) + Math.random() * 0.15;
      stats.away_xg = (stats.away_xg ?? 0) + Math.random() * 0.12;
      stats.home_possession = Math.round(45 + Math.random() * 15);
      stats.away_possession = 100 - stats.home_possession;
      stats.home_pass_accuracy = Math.round(78 + Math.random() * 12);
      stats.away_pass_accuracy = Math.round(78 + Math.random() * 12);
      if (event?.type === "yellow_card") {
        if (event.team_id === homeTeamId) stats.home_yellow_cards = (stats.home_yellow_cards ?? 0) + 1;
        else stats.away_yellow_cards = (stats.away_yellow_cards ?? 0) + 1;
      }
      stats.updated_at = new Date().toISOString();

      return {
        ...prev,
        minute: nextMinute,
        period: nextPeriod,
        homeScore,
        awayScore,
        stats,
        events: newEvents,
        isRunning: nextPeriod !== "FT",
      };
    });
  }, [matchId, homeTeamId, awayTeamId]);

  const start = useCallback(() => {
    setState((prev) => {
      if (prev.period === "FT") {
        return {
          minute: 0,
          homeScore: 0,
          awayScore: 0,
          stats: createInitialStats(),
          events: [],
          isRunning: true,
          period: "1H",
        };
      }
      return { ...prev, isRunning: true };
    });
  }, []);

  const pause = useCallback(() => {
    setState((prev) => ({ ...prev, isRunning: false }));
  }, []);

  const reset = useCallback(() => {
    setState({
      minute: 0,
      homeScore: 0,
      awayScore: 0,
      stats: createInitialStats(),
      events: [],
      isRunning: false,
      period: "1H",
    });
  }, []);

  useEffect(() => {
    if (state.isRunning) {
      intervalRef.current = setInterval(tick, 3000);
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [state.isRunning, tick]);

  return { ...state, start, pause, reset };
}
