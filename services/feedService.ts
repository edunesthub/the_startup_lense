import { ArticleStory, FounderDrop, FeedItem, EcosystemReport } from '@/types';
import { MOCK_STORIES, MOCK_FOUNDER_DROPS, MOCK_TIMELINE_ENTRIES, MOCK_STARTUPS, MOCK_ECOSYSTEM_REPORTS } from '@/data/mockData';

export const feedService = {
  async getFeaturedStories(): Promise<ArticleStory[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(MOCK_STORIES);
      }, 100);
    });
  },

  async getAllStories(category?: string): Promise<ArticleStory[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        let result = [...MOCK_STORIES];
        if (category && category !== 'All') {
          result = result.filter((s) => s.category.toLowerCase() === category.toLowerCase());
        }
        resolve(result);
      }, 100);
    });
  },

  async getStoryBySlug(slug: string): Promise<ArticleStory | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const story = MOCK_STORIES.find((s) => s.slug === slug);
        resolve(story || null);
      }, 100);
    });
  },

  async getFounderDrops(): Promise<FounderDrop[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(MOCK_FOUNDER_DROPS);
      }, 100);
    });
  },

  async getEcosystemReports(category?: string): Promise<EcosystemReport[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        let result = [...MOCK_ECOSYSTEM_REPORTS];
        if (category && category !== 'All') {
          result = result.filter((r) => r.category.toLowerCase() === category.toLowerCase());
        }
        resolve(result);
      }, 100);
    });
  },

  async getReportBySlug(slug: string): Promise<EcosystemReport | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const report = MOCK_ECOSYSTEM_REPORTS.find((r) => r.slug === slug);
        resolve(report || null);
      }, 100);
    });
  },

  async getUnifiedDiscoveryFeed(): Promise<FeedItem[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const items: FeedItem[] = [
          ...MOCK_STORIES.map((story) => ({
            id: `story-${story.id}`,
            type: 'story' as const,
            timestamp: story.publishedAt,
            data: story
          })),
          ...MOCK_FOUNDER_DROPS.map((drop) => ({
            id: `drop-${drop.id}`,
            type: 'founder_drop' as const,
            timestamp: drop.date,
            data: drop
          })),
          ...MOCK_TIMELINE_ENTRIES.map((entry) => ({
            id: `timeline-${entry.id}`,
            type: 'builder_update' as const,
            timestamp: entry.timestamp,
            data: entry
          })),
          ...MOCK_STARTUPS.map((startup) => ({
            id: `startup-${startup.id}`,
            type: 'startup_launch' as const,
            timestamp: startup.launchDate,
            data: startup
          }))
        ];
        resolve(items);
      }, 100);
    });
  }
};
