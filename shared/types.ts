export type TemplateId = "classic" | "journey" | "heroGrid" | "eventFocus" | "walletCard";

export type ActionType = "view" | "click" | "watch" | "share" | "open";

export type Frequency = "daily" | "weekly" | "once";

export type RewardType = "points" | "stamps";

export interface Outlet {
  id: string;
  name: string;
  logoUrl?: string;
  accentColor: string;
  timezone: string;
  templateId: TemplateId;
  templateConfig: TemplateConfig;
  loyaltySettings: LoyaltySettings;
}

export interface TemplateConfig {
  toggles: {
    tasks: boolean;
    news: boolean;
    events: boolean;
    ads: boolean;
    video: boolean;
  };
  blocks: Block[];
  accentColor?: string;
  name?: string;
  logoUrl?: string;
}

export interface LoyaltySettings {
  stampsRequired: number;
  consumeOnRedeem: boolean;
  welcomeBonus: {
    stamps: number;
    points: number;
  };
}

export interface Block {
  id: string;
  title: string;
  subtitle?: string;
  type: "task" | "news" | "event" | "promo" | "hero" | "link";
  actionType?: ActionType;
  targetId?: string | null;
  visible?: boolean;
  order?: number;
  icon?: string;
}

export interface User {
  id: string;
  firstName: string;
  phoneE164: string;
  token: string;
  createdAt: number;
}

export interface CustomerProfile {
  joined: boolean;
  onboardingSeen: boolean;
  preferences: {
    promos: boolean;
  };
  notes: string[];
}

export interface CustomerLoyalty {
  userId: string;
  outletId: string;
  points: number;
  stamps: Record<string, number>;
  rewards: string[];
  lastActivity: number;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  actionType: ActionType;
  reward: {
    type: RewardType;
    amount: number;
  };
  frequency: Frequency;
  cooldownHours: number;
}

export interface Reward {
  id: string;
  userId: string;
  title: string;
  details: string;
  issuedAt: number;
  redeemable: boolean;
  redeemedAt?: number;
  issuedBy: string;
}

export interface ModalEvent {
  type: "rewardIssued" | "instantReward";
  rewardId: string;
  ts: number;
}

export interface TaskCompleted {
  lastCompletedAt: number;
}

export interface AuditLog {
  actorId: string;
  action: string;
  details: string;
  before?: any;
  after?: any;
  ts: number;
}

export interface Content {
  news: NewsItem[];
  events: EventItem[];
  ads: AdItem[];
  videos: VideoItem[];
}

export interface NewsItem {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  publishedAt: number;
}

export interface EventItem {
  id: string;
  title: string;
  description: string;
  date: number;
  imageUrl?: string;
}

export interface AdItem {
  id: string;
  title: string;
  imageUrl: string;
  linkUrl?: string;
}

export interface VideoItem {
  id: string;
  title: string;
  videoUrl: string;
  thumbnailUrl?: string;
}

export const TEMPLATE_META: Record<TemplateId, { label: string; defaultToggles: TemplateConfig["toggles"] }> = {
  classic: {
    label: "Classic Progress",
    defaultToggles: { tasks: true, news: false, events: false, ads: false, video: false }
  },
  journey: {
    label: "Journey Map",
    defaultToggles: { tasks: true, news: false, events: true, ads: false, video: false }
  },
  heroGrid: {
    label: "Hero Grid",
    defaultToggles: { tasks: true, news: true, events: true, ads: true, video: true }
  },
  eventFocus: {
    label: "Event Focus",
    defaultToggles: { tasks: true, news: true, events: true, ads: false, video: true }
  },
  walletCard: {
    label: "Wallet Card",
    defaultToggles: { tasks: true, news: false, events: true, ads: true, video: false }
  }
};
