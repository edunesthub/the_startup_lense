import { Startup, StartupUpdate } from '@/types';
import { MOCK_STARTUPS } from '@/data/mockData';

export const startupService = {
  async getFeaturedStartups(): Promise<Startup[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(MOCK_STARTUPS.filter((s) => s.featured));
      }, 100);
    });
  },

  async getAllStartups(filters?: { country?: string; stage?: string; industry?: string; query?: string }): Promise<Startup[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        let result = [...MOCK_STARTUPS];
        if (filters?.country && filters.country !== 'All') {
          result = result.filter((s) => s.location.country.toLowerCase() === filters.country?.toLowerCase());
        }
        if (filters?.stage && filters.stage !== 'All') {
          result = result.filter((s) => s.stage === filters.stage);
        }
        if (filters?.industry && filters.industry !== 'All') {
          result = result.filter((s) => s.industry.some((ind) => ind.toLowerCase() === filters.industry?.toLowerCase()));
        }
        if (filters?.query) {
          const q = filters.query.toLowerCase();
          result = result.filter(
            (s) =>
              s.name.toLowerCase().includes(q) ||
              s.tagline.toLowerCase().includes(q) ||
              s.description.toLowerCase().includes(q)
          );
        }
        resolve(result);
      }, 100);
    });
  },

  async getStartupBySlug(slug: string): Promise<Startup | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const startup = MOCK_STARTUPS.find((s) => s.slug.toLowerCase() === slug.toLowerCase());
        resolve(startup || null);
      }, 100);
    });
  },

  async getStartupUpdates(startupId: string): Promise<StartupUpdate[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const startup = MOCK_STARTUPS.find((s) => s.id === startupId);
        resolve(startup?.updates || []);
      }, 100);
    });
  }
};
