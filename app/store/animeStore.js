'use client';

import { create } from 'zustand';

// 初始化一些示例数据
const initialAnimes = [
  {
    id: '1',
    name: '示例动画1',
    cover: '',
    description: '这是一个示例动画',
    episodes: [
      {
        id: '1-1',
        name: '第1集',
        playUrl: 'https://example.com/episode1.mp4',
        duration: 1440, // 24分钟
        episodeNumber: 1,
      },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const useAnimeStore = create((set) => ({
  animes: initialAnimes,
  addAnime: (anime) => {
    const newAnime = {
      ...anime,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    set((state) => ({
      animes: [...state.animes, newAnime],
    }));
  },
  updateAnime: (id, updates) => {
    set((state) => ({
      animes: state.animes.map((anime) =>
        anime.id === id
          ? { ...anime, ...updates, updatedAt: new Date().toISOString() }
          : anime
      ),
    }));
  },
  deleteAnime: (id) => {
    set((state) => ({
      animes: state.animes.filter((anime) => anime.id !== id),
    }));
  },
  addEpisode: (animeId, episode) => {
    set((state) => ({
      animes: state.animes.map((anime) => {
        if (anime.id === animeId) {
          const newEpisode = {
            ...episode,
            id: `${animeId}-${Date.now()}`,
          };
          return {
            ...anime,
            episodes: [...(anime.episodes || []), newEpisode],
            updatedAt: new Date().toISOString(),
          };
        }
        return anime;
      }),
    }));
  },
  updateEpisode: (animeId, episodeId, updates) => {
    set((state) => ({
      animes: state.animes.map((anime) => {
        if (anime.id === animeId) {
          return {
            ...anime,
            episodes: (anime.episodes || []).map((episode) =>
              episode.id === episodeId
                ? { ...episode, ...updates }
                : episode
            ),
            updatedAt: new Date().toISOString(),
          };
        }
        return anime;
      }),
    }));
  },
  deleteEpisode: (animeId, episodeId) => {
    set((state) => ({
      animes: state.animes.map((anime) => {
        if (anime.id === animeId) {
          return {
            ...anime,
            episodes: (anime.episodes || []).filter((episode) => episode.id !== episodeId),
            updatedAt: new Date().toISOString(),
          };
        }
        return anime;
      }),
    }));
  },
}));

