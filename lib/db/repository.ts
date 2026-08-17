import { dbAdapter } from './connection';
import { DbBuilderRecord, DbStartupRecord, DbRawLogRecord, DbEcosystemReportRecord, DbNotificationRecord, DbUserActionRecord, DbCommentRecord } from './schema';
import { MOCK_BUILDERS, MOCK_STARTUPS, MOCK_NOTIFICATIONS, MOCK_ECOSYSTEM_REPORTS, MOCK_STORIES } from '@/data/mockData';

// Persistent memory store
let buildersStore: DbBuilderRecord[] = [...MOCK_BUILDERS.map((b) => ({ ...b, createdAt: '2026-01-01', updatedAt: '2026-08-17' }))];
let startupsStore: DbStartupRecord[] = [...MOCK_STARTUPS.map((s) => ({ ...s, createdAt: '2026-01-01', updatedAt: '2026-08-17' }))];
let reportsStore: DbEcosystemReportRecord[] = [...MOCK_ECOSYSTEM_REPORTS];
let notificationsStore: DbNotificationRecord[] = [...MOCK_NOTIFICATIONS.map((n) => ({ ...n, userId: 'usr_me' }))];
let rawLogsStore: DbRawLogRecord[] = [];
let commentsStore: DbCommentRecord[] = [];

// Track active user persistent actions (upvotes, saves, follows, reactions)
let userActionsStore: Record<string, DbUserActionRecord> = {
  usr_me: {
    userId: 'usr_me',
    upvotedStartups: [],
    savedStartups: [],
    followedBuilders: [],
    reactedStories: [],
  },
};

export const dbRepository = {
  // Builders Persistence
  async getAllBuilders(): Promise<DbBuilderRecord[]> {
    await dbAdapter.connect();
    return buildersStore;
  },

  async getBuilderByUsername(username: string): Promise<DbBuilderRecord | undefined> {
    await dbAdapter.connect();
    return buildersStore.find((b) => b.username === username);
  },

  async toggleBuilderFollow(username: string, userId: string = 'usr_me'): Promise<{ isFollowing: boolean; followersCount: number }> {
    await dbAdapter.connect();
    if (!userActionsStore[userId]) {
      userActionsStore[userId] = { userId, upvotedStartups: [], savedStartups: [], followedBuilders: [], reactedStories: [] };
    }

    const builder = buildersStore.find((b) => b.username === username);
    const follows = userActionsStore[userId].followedBuilders;
    const index = follows.indexOf(username);
    let isFollowing = false;

    if (index >= 0) {
      follows.splice(index, 1);
      if (builder) builder.followersCount = Math.max(0, builder.followersCount - 1);
    } else {
      follows.push(username);
      if (builder) builder.followersCount += 1;
      isFollowing = true;
    }

    return { isFollowing, followersCount: builder?.followersCount || 0 };
  },

  // Startups Persistence
  async getAllStartups(): Promise<DbStartupRecord[]> {
    await dbAdapter.connect();
    return startupsStore;
  },

  async getStartupBySlug(slug: string): Promise<DbStartupRecord | undefined> {
    await dbAdapter.connect();
    return startupsStore.find((s) => s.slug === slug);
  },

  async toggleStartupUpvote(slug: string, userId: string = 'usr_me'): Promise<{ isUpvoted: boolean; upvotesCount: number }> {
    await dbAdapter.connect();
    if (!userActionsStore[userId]) {
      userActionsStore[userId] = { userId, upvotedStartups: [], savedStartups: [], followedBuilders: [], reactedStories: [] };
    }

    const startup = startupsStore.find((s) => s.slug === slug);
    const upvotes = userActionsStore[userId].upvotedStartups;
    const index = upvotes.indexOf(slug);
    let isUpvoted = false;

    if (index >= 0) {
      upvotes.splice(index, 1);
      if (startup) startup.upvotesCount = Math.max(0, startup.upvotesCount - 1);
    } else {
      upvotes.push(slug);
      if (startup) startup.upvotesCount += 1;
      isUpvoted = true;
    }

    return { isUpvoted, upvotesCount: startup?.upvotesCount || 0 };
  },

  async toggleStartupSave(slug: string, userId: string = 'usr_me'): Promise<{ isSaved: boolean }> {
    await dbAdapter.connect();
    if (!userActionsStore[userId]) {
      userActionsStore[userId] = { userId, upvotedStartups: [], savedStartups: [], followedBuilders: [], reactedStories: [] };
    }

    const saves = userActionsStore[userId].savedStartups;
    const index = saves.indexOf(slug);
    let isSaved = false;

    if (index >= 0) {
      saves.splice(index, 1);
    } else {
      saves.push(slug);
      isSaved = true;
    }

    return { isSaved };
  },

  // Story Reactions Persistence
  async toggleStoryReaction(storyId: string, userId: string = 'usr_me'): Promise<{ isReacted: boolean }> {
    await dbAdapter.connect();
    if (!userActionsStore[userId]) {
      userActionsStore[userId] = { userId, upvotedStartups: [], savedStartups: [], followedBuilders: [], reactedStories: [] };
    }

    const reactions = userActionsStore[userId].reactedStories;
    const index = reactions.indexOf(storyId);
    let isReacted = false;

    if (index >= 0) {
      reactions.splice(index, 1);
    } else {
      reactions.push(storyId);
      isReacted = true;
    }

    return { isReacted };
  },

  // Comments Persistence
  async addComment(data: Omit<DbCommentRecord, 'id' | 'createdAt'>): Promise<DbCommentRecord> {
    await dbAdapter.connect();
    const newComment: DbCommentRecord = {
      id: `cmt_${Date.now()}`,
      ...data,
      createdAt: new Date().toISOString(),
    };
    commentsStore.push(newComment);
    return newComment;
  },

  async getComments(entityId: string): Promise<DbCommentRecord[]> {
    await dbAdapter.connect();
    return commentsStore.filter((c) => c.entityId === entityId);
  },

  // User Actions Summary
  async getUserActions(userId: string = 'usr_me'): Promise<DbUserActionRecord> {
    await dbAdapter.connect();
    if (!userActionsStore[userId]) {
      userActionsStore[userId] = { userId, upvotedStartups: [], savedStartups: [], followedBuilders: [], reactedStories: [] };
    }
    return userActionsStore[userId];
  },

  // Raw Progress Logs Persistence
  async createRawLog(data: Omit<DbRawLogRecord, 'id' | 'createdAt' | 'likesCount' | 'commentsCount'>): Promise<DbRawLogRecord> {
    await dbAdapter.connect();
    const newLog: DbRawLogRecord = {
      id: `log_${Date.now()}`,
      ...data,
      likesCount: 0,
      commentsCount: 0,
      createdAt: new Date().toISOString(),
    };
    rawLogsStore.unshift(newLog);
    return newLog;
  },

  // Ecosystem Reports Persistence
  async getAllReports(): Promise<DbEcosystemReportRecord[]> {
    await dbAdapter.connect();
    return reportsStore;
  },

  // Notifications Persistence
  async getNotifications(userId: string = 'usr_me'): Promise<DbNotificationRecord[]> {
    await dbAdapter.connect();
    return notificationsStore.filter((n) => n.userId === userId);
  },

  async markAllNotificationsRead(userId: string = 'usr_me'): Promise<boolean> {
    await dbAdapter.connect();
    notificationsStore = notificationsStore.map((n) => (n.userId === userId ? { ...n, read: true } : n));
    return true;
  },
};
