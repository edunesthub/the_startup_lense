export type CountryCode = 'NG' | 'GH' | 'KE' | 'ZA' | 'RW' | 'EG' | 'UG' | string;

export interface Location {
  city: string;
  country: string;
  countryCode?: CountryCode;
}

export type StartupStage = 'Idea' | 'MVP' | 'Launched' | string;

export interface SocialLinks {
  twitter?: string;
  linkedin?: string;
  github?: string;
  website?: string;
}

export interface Builder {
  id: string;
  username: string;
  name: string;
  avatar: string;
  headline: string;
  bio: string;
  location: Location;
  skills: string[];
  currentStartupId?: string;
  currentStartupName?: string;
  currentStartupRole?: string;
  currentStartupSlug?: string;
  stage: StartupStage;
  lensScore: number;
  followersCount: number;
  followingCount: number;
  endorsementsCount: number;
  isVerified?: boolean;
  socials?: SocialLinks;
  joinedDate: string;
  featured?: boolean;
  buildInPublicActive?: boolean;
  velocityScore?: number;
}

export interface TimelineEntry {
  id: string;
  builderId: string;
  startupId?: string;
  startupName?: string;
  type?: string;
  date?: string;
  timestamp: string;
  title: string;
  content?: string;
  description?: string;
  category?: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'video';
  metrics?: {
    label: string;
    value: string;
  }[];
  likesCount?: number;
  reactionsCount?: number;
  commentsCount?: number;
}

export interface StartupUpdate {
  id: string;
  startupId: string;
  authorId?: string;
  authorName?: string;
  authorAvatar?: string;
  date?: string;
  publishedAt?: string;
  title: string;
  content: string;
  category?: string;
  mediaUrl?: string;
  metrics?: {
    label: string;
    value: string;
  }[];
  metricsDelta?: {
    label: string;
    value: string;
  };
  reactionsCount?: number;
}

export interface Startup {
  id: string;
  slug: string;
  name: string;
  logo: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  stage: StartupStage;
  location: Location;
  industry: string[];
  techStack: string[];
  website?: string;
  lensScore: number;
  followersCount?: number;
  upvotesCount: number;
  founderIds: string[];
  launchDate?: string;
  featured?: boolean;
  updates?: StartupUpdate[];
  aiFeedbackSummary?: string;
}

export interface FounderDrop {
  id: string;
  builderId: string;
  builderName: string;
  builderUsername?: string;
  builderAvatar: string;
  builderRole?: string;
  startupName?: string;
  startupLogo?: string;
  title?: string;
  content?: string;
  category?: string;
  date?: string;
  publishedAt?: string;
  videoUrl?: string;
  duration?: string;
  mediaUrl?: string;
  likesCount?: number;
  reactionsCount?: number;
  commentsCount?: number;
  userReacted?: boolean;
  userSaved?: boolean;
}

export interface ArticleStory {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  coverImage: string;
  authorId?: string;
  authorName: string;
  authorAvatar: string;
  authorRole: string;
  publishedAt: string;
  readTime: string;
  category: string;
  content: string;
  tldr: string[];
  tags: string[];
  reactionsCount: number;
  commentsCount?: number;
  featured?: boolean;
  audioUrl?: string;
  audioDuration?: string;
}

export interface EcosystemReport {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  quarter: string;
  year?: number;
  category: string;
  coverImage: string;
  publishedAt: string;
  readTime: string;
  downloadsCount: number;
  keyTakeaways: string[];
  pdfUrl?: string;
  summary: string;
  dataPoints: {
    label: string;
    value: string;
    growth: string;
  }[];
  featured?: boolean;
}

export type FeedItemType = 'story' | 'builder_update' | 'founder_drop' | 'startup_launch';

export interface FeedItem {
  id: string;
  type: FeedItemType;
  timestamp?: string;
  data: ArticleStory | TimelineEntry | FounderDrop | Startup;
}

export interface Comment {
  id: string;
  targetId: string;
  authorId?: string;
  authorName: string;
  authorAvatar: string;
  authorRole: string;
  content: string;
  timestamp: string;
  likesCount: number;
  parentId?: string;
  replies?: Comment[];
}

export type ReactionType = 'fire' | 'clap' | 'rocket' | 'mindblown' | 'like';

export interface NotificationItem {
  id: string;
  userId?: string;
  type: 'follow' | 'comment' | 'reaction' | 'milestone' | 'launch';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
  actorAvatar?: string;
}

export interface StartupLensScoreBreakdown {
  overall: number;
  consistency: number;
  ideaClarity: number;
  updateVelocity: number;
  communityEngagement: number;
}

export interface EcosystemTrend {
  id: string;
  title: string;
  growthPercentage: string;
  region: string;
  description: string;
  category: string;
  builderCount: number;
}

export interface SubmissionPayload {
  type: 'story' | 'startup' | 'update';
  title: string;
  summary: string;
  details: string;
  category: string;
  mediaUrl?: string;
  submitterEmail: string;
  submitterName: string;
}
