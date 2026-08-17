/**
 * DATABASE SCHEMAS & DATA CONTRACT DEFINITIONS
 * 
 * Strict data entity schemas for Builders, Startups, Raw Logs, Reports, Notifications, User Actions (Upvotes, Follows, Saves, Reactions, Comments).
 */

export interface DbBuilderRecord {
  id: string;
  name: string;
  username: string;
  avatar: string;
  headline: string;
  bio: string;
  stage: string;
  lensScore: number;
  location: { city: string; country: string; countryCode?: string };
  skills: string[];
  followersCount: number;
  isVerified?: boolean;
  buildInPublicActive?: boolean;
  currentStartupName?: string;
  currentStartupSlug?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface DbStartupRecord {
  id: string;
  name: string;
  slug: string;
  logo: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  stage: string;
  lensScore: number;
  upvotesCount: number;
  industry: string[];
  location: { city: string; country: string; countryCode?: string };
  techStack: string[];
  website?: string;
  founders?: { builderId: string; name: string; avatar: string; role: string }[];
  aiFeedbackSummary?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface DbRawLogRecord {
  id: string;
  builderId: string;
  builderName: string;
  builderUsername: string;
  category: 'Progress' | 'Lesson' | 'Challenge' | 'Insight';
  content: string;
  videoAttached?: boolean;
  likesCount: number;
  commentsCount: number;
  createdAt: string;
}

export interface DbEcosystemReportRecord {
  id: string;
  title: string;
  slug: string;
  summary: string;
  quarter: string;
  publishedAt: string;
  coverImage: string;
  category: string;
  readTime: string;
  downloadCount?: number;
  keyTakeaways: string[];
  dataPoints: { label: string; value: string; growth: string }[];
  featured?: boolean;
}

export interface DbNotificationRecord {
  id: string;
  userId?: string;
  actorId?: string;
  actorName?: string;
  actorAvatar?: string;
  type: 'follow' | 'milestone' | 'comment' | 'reaction' | 'launch';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

export interface DbUserActionRecord {
  userId: string;
  upvotedStartups: string[];
  savedStartups: string[];
  followedBuilders: string[];
  reactedStories: string[];
}

export interface DbCommentRecord {
  id: string;
  entityId: string;
  entityType: 'story' | 'startup';
  authorName: string;
  authorAvatar: string;
  authorRole: string;
  content: string;
  createdAt: string;
}
