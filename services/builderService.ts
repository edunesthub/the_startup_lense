import { Builder, TimelineEntry, FounderDrop } from '@/types';
import { MOCK_BUILDERS, MOCK_TIMELINE_ENTRIES, MOCK_FOUNDER_DROPS } from '@/data/mockData';

export const builderService = {
  async getFeaturedBuilders(): Promise<Builder[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(MOCK_BUILDERS.filter((b) => b.featured));
      }, 100);
    });
  },

  async getAllBuilders(filters?: { country?: string; stage?: string; query?: string }): Promise<Builder[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        let result = [...MOCK_BUILDERS];
        if (filters?.country && filters.country !== 'All') {
          result = result.filter((b) => b.location.country.toLowerCase() === filters.country?.toLowerCase());
        }
        if (filters?.stage && filters.stage !== 'All') {
          result = result.filter((b) => b.stage === filters.stage);
        }
        if (filters?.query) {
          const q = filters.query.toLowerCase();
          result = result.filter(
            (b) =>
              b.name.toLowerCase().includes(q) ||
              b.headline.toLowerCase().includes(q) ||
              b.skills.some((s) => s.toLowerCase().includes(q))
          );
        }
        resolve(result);
      }, 100);
    });
  },

  async getBuilderByUsername(username: string): Promise<Builder | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const builder = MOCK_BUILDERS.find((b) => b.username.toLowerCase() === username.toLowerCase());
        resolve(builder || null);
      }, 100);
    });
  },

  async getBuilderTimeline(builderId: string): Promise<TimelineEntry[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const timeline = MOCK_TIMELINE_ENTRIES.filter((t) => t.builderId === builderId);
        resolve(timeline);
      }, 100);
    });
  },

  async getBuilderFounderDrops(builderId: string): Promise<FounderDrop[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const drops = MOCK_FOUNDER_DROPS.filter((fd) => fd.builderId === builderId);
        resolve(drops);
      }, 100);
    });
  },

  async getUnderratedBuilders(): Promise<Builder[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Sort by lensScore & consistency signals
        const sorted = [...MOCK_BUILDERS].sort((a, b) => b.lensScore - a.lensScore);
        resolve(sorted);
      }, 100);
    });
  }
};
