import { Builder, Startup, ArticleStory } from '@/types';
import { MOCK_BUILDERS, MOCK_STARTUPS, MOCK_STORIES } from '@/data/mockData';

export interface SearchResults {
  builders: Builder[];
  startups: Startup[];
  stories: ArticleStory[];
}

export const searchService = {
  async searchEcosystem(query: string): Promise<SearchResults> {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (!query.trim()) {
          resolve({ builders: [], startups: [], stories: [] });
          return;
        }

        const q = query.toLowerCase();

        const builders = MOCK_BUILDERS.filter(
          (b) =>
            b.name.toLowerCase().includes(q) ||
            b.headline.toLowerCase().includes(q) ||
            b.skills.some((s) => s.toLowerCase().includes(q)) ||
            b.location.country.toLowerCase().includes(q) ||
            b.location.city.toLowerCase().includes(q)
        );

        const startups = MOCK_STARTUPS.filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            s.tagline.toLowerCase().includes(q) ||
            s.industry.some((ind) => ind.toLowerCase().includes(q)) ||
            s.location.country.toLowerCase().includes(q)
        );

        const stories = MOCK_STORIES.filter(
          (st) =>
            st.title.toLowerCase().includes(q) ||
            st.subtitle.toLowerCase().includes(q) ||
            st.tags.some((t) => t.toLowerCase().includes(q))
        );

        resolve({ builders, startups, stories });
      }, 100);
    });
  }
};
