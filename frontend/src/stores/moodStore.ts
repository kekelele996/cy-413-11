import { create } from 'zustand';
import * as moodApi from '../api/mood';
import type { Mood, MoodPayload, MoodTrendPoint } from '../types';

interface MoodState {
  moods: Mood[];
  trend: MoodTrendPoint[];
  loading: boolean;
  loadMoods: (params?: { start_date?: string; end_date?: string }) => Promise<void>;
  loadTrend: () => Promise<void>;
  createMood: (payload: MoodPayload) => Promise<void>;
}

export const useMoodStore = create<MoodState>((set, get) => ({
  moods: [],
  trend: [],
  loading: false,
  loadMoods: async (params) => {
    set({ loading: true });
    try {
      const moods = await moodApi.getMoods(params);
      set({ moods });
    } finally {
      set({ loading: false });
    }
  },
  loadTrend: async () => {
    const trend = await moodApi.getMoodTrend();
    set({ trend });
  },
  createMood: async (payload) => {
    await moodApi.createMood(payload);
    await get().loadMoods();
    await get().loadTrend();
  },
}));
