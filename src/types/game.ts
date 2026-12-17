export type TabId = 'studio' | 'comments' | 'shop' | 'sponsors' | 'trophies';

export type VideoStyleId = 'serioes' | 'uebertrieben' | 'clickbait';

export type CommentArchetype = 'fan' | 'witzig' | 'troll';

export type MilestoneTier = 'silver' | 'gold' | 'diamond';

export interface VideoTopic {
  id: string;
  name: string;
  category: string;
  description: string;
  baseViews: number;
  energyCost: number;
  viralPotential: number; // 0.8 to 1.6
  cpmMultiplier: number; // ad revenue multiplier
  accentFrom: string;
  accentTo: string;
  sampleTitles: Record<VideoStyleId, string>;
}

export interface VideoStyle {
  id: VideoStyleId;
  name: string;
  shortDesc: string;
  viewsMultiplier: number;
  subsMultiplier: number;
  energyDelta: number;
  moodDelta: number;
  viralBonus: number;
  strikeRisk: number;
}

export interface RandomVideoEvent {
  id: string;
  title: string;
  description: string;
  tone: 'positive' | 'negative' | 'epic';
  viewsMultiplier: number;
  subsMultiplier: number;
  revenueMultiplier: number; // 0 for copyright strike!
  moodDelta: number;
}

export interface ViewerComment {
  id: string;
  videoId: string;
  videoTitle: string;
  author: string;
  avatarBg: string;
  initials: string;
  archetype: CommentArchetype;
  text: string;
  likes: number;
  timeAgo: string;
  actionTaken: 'none' | 'heart' | 'roast';
  creatorReply?: string;
  viewerFollowUp?: string;
  moodImpact?: number;
  bonusSubs?: number;
}

export interface PublishedVideo {
  id: string;
  day: number;
  title: string;
  topicId: string;
  topicName: string;
  category: string;
  styleId: VideoStyleId;
  styleName: string;
  accentFrom: string;
  accentTo: string;
  views: number;
  likes: number;
  newSubs: number;
  revenue: number;
  event: RandomVideoEvent | null;
  timestamp: string;
}

export interface SetupUpgrade {
  id: string;
  name: string;
  category: 'Audio' | 'Licht & Bild' | 'Schnitt' | 'Studio' | 'Team';
  description: string;
  price: number;
  viewsMultiplier: number; // multiplicative or additive boost shown clearly
  energyReduction: number; // flat energy saved per video
  revenueBonus: number; // percentage RPM boost (e.g., 0.1 = +10%)
  iconKey:
    | 'mic'
    | 'lamp'
    | 'scissors'
    | 'monitor'
    | 'camera'
    | 'sliders'
    | 'user-check'
    | 'palette'
    | 'building'
    | 'crown';
}

export interface SponsorOffer {
  id: string;
  brand: string;
  productType: string;
  pitch: string;
  basePayout: number;
  minSubs: number;
  annoyanceChance: number; // 0 to 1
  moodPenaltyIfAnnoyed: number; // negative number
  moodBonusIfLiked: number; // positive or 0
  subLossPercentIfBacklash: number; // e.g., 0.02
  riskLabel: 'Sicher' | 'Mittel' | 'Riskant';
  accentColor: string;
  acceptedToday?: boolean;
  declinedToday?: boolean;
}

export interface MilestoneInfo {
  tier: MilestoneTier;
  name: string;
  subsRequired: number;
  subtitle: string;
  imagePath: string;
  accentColor: string;
  glowColor: string;
  rewardCash: number;
}

export interface ActiveUploadTicker {
  videoId: string;
  title: string;
  topic: VideoTopic;
  style: VideoStyle;
  progress: number; // 0 to 100
  targetViews: number;
  targetLikes: number;
  targetSubs: number;
  targetRevenue: number;
  currentViews: number;
  currentLikes: number;
  currentSubs: number;
  currentRevenue: number;
  event: RandomVideoEvent | null;
  eventRevealed: boolean;
  chartPoints: number[];
}

export interface DaySummary {
  newDay: number;
  passiveViews: number;
  passiveSubs: number;
  passiveRevenue: number;
  trendingTopicName: string;
}

export interface GameState {
  channelName: string;
  day: number;
  subscribers: number;
  totalViews: number;
  money: number;
  energy: number;
  mood: number; // 0 to 100 Community-Stimmung
  ownedUpgrades: string[];
  videos: PublishedVideo[];
  comments: ViewerComment[];
  unlockedMilestones: MilestoneTier[];
  trendingTopicId: string;
  dailySponsorIds: string[];
  acceptedSponsorsToday: string[];
  declinedSponsorsToday: string[];
  totalSponsorEarnings: number;
  soundEnabled: boolean;
}
