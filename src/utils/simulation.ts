import {
  RANDOM_VIDEO_EVENTS,
  SETUP_UPGRADES,
  VIDEO_TOPICS,
} from '../data/gameData';
import {
  DaySummary,
  GameState,
  RandomVideoEvent,
  SponsorOffer,
  VideoStyle,
  VideoTopic,
} from '../types/game';

export interface SetupSummary {
  viewsMultiplier: number;
  energyReduction: number;
  revenueMultiplier: number;
  tierName: string;
}

export function getSetupStats(ownedIds: string[]): SetupSummary {
  const owned = SETUP_UPGRADES.filter((u) => ownedIds.includes(u.id));
  const extraMult = owned.reduce((acc, u) => acc + (u.viewsMultiplier - 1), 0);
  const energyReduction = owned.reduce((acc, u) => acc + u.energyReduction, 0);
  const revBonus = owned.reduce((acc, u) => acc + u.revenueBonus, 0);

  let tierName = 'Handy & Kinderzimmer';
  if (owned.length >= 9) tierName = 'Globales Medien-Imperium';
  else if (owned.length >= 7) tierName = 'Profi-Produktionsstudio';
  else if (owned.length >= 5) tierName = '4K-Creator-Studio';
  else if (owned.length >= 3) tierName = 'RGB-Streaming-Setup';
  else if (owned.length >= 1) tierName = 'Starter-Home-Setup';

  return {
    viewsMultiplier: Number((1 + extraMult).toFixed(2)),
    energyReduction,
    revenueMultiplier: Number((1 + revBonus).toFixed(2)),
    tierName,
  };
}

export function getVideoEnergyCost(
  topic: VideoTopic,
  style: VideoStyle,
  ownedUpgradeIds: string[]
): number {
  const { energyReduction } = getSetupStats(ownedUpgradeIds);
  const raw = topic.energyCost + style.energyDelta - Math.round(energyReduction * 0.55);
  return Math.max(8, raw);
}

export function rollRandomVideoEvent(
  topic: VideoTopic,
  style: VideoStyle
): RandomVideoEvent | null {
  // ~48% chance of an entertaining random event per video so gameplay feels lively
  const roll = Math.random();
  const triggerThreshold = 0.44 + style.viralBonus;
  if (roll > triggerThreshold) return null;

  // Determine whether negative or positive event occurs
  const negativeRoll = Math.random();
  const strikeChance = style.strikeRisk + 0.14;
  if (negativeRoll < strikeChance) {
    const negatives = RANDOM_VIDEO_EVENTS.filter((e) => e.tone === 'negative');
    return negatives[Math.floor(Math.random() * negatives.length)];
  }

  // Chance for the iconic x5 Big YouTuber Reaction
  const epicChance = 0.16 * topic.viralPotential + style.viralBonus;
  if (Math.random() < epicChance) {
    return RANDOM_VIDEO_EVENTS.find((e) => e.id === 'big-youtuber-react') || RANDOM_VIDEO_EVENTS[0];
  }

  const positives = RANDOM_VIDEO_EVENTS.filter((e) => e.tone === 'positive');
  return positives[Math.floor(Math.random() * positives.length)];
}

export interface VideoOutcome {
  views: number;
  likes: number;
  newSubs: number;
  revenue: number;
  event: RandomVideoEvent | null;
  moodDelta: number;
}

export function calculateVideoOutcome(
  state: GameState,
  topic: VideoTopic,
  style: VideoStyle
): VideoOutcome {
  const setup = getSetupStats(state.ownedUpgrades);
  const isTrending = state.trendingTopicId === topic.id;
  const trendMult = isTrending ? 1.4 : 1.0;

  // Mood multiplier: 0.72x at 0% mood up to 1.35x at 100% mood
  const moodMult = 0.72 + (state.mood / 100) * 0.63;

  // Base organic audience scales smoothly with existing subscribers
  const organicAudience = topic.baseViews + state.subscribers * 0.36;
  const variance = 0.85 + Math.random() * 0.35;

  const event = rollRandomVideoEvent(topic, style);
  const evViewsMult = event ? event.viewsMultiplier : 1;
  const evSubsMult = event ? event.subsMultiplier : 1;
  const evRevMult = event ? event.revenueMultiplier : 1;

  const views = Math.max(
    65,
    Math.round(
      organicAudience *
        setup.viewsMultiplier *
        style.viewsMultiplier *
        trendMult *
        moodMult *
        evViewsMult *
        variance
    )
  );

  // Like rate depends on mood and style (between 4% and 14%)
  const likeRatio = Math.min(
    0.16,
    Math.max(0.035, 0.05 + (state.mood / 100) * 0.075 + (style.id === 'serioes' ? 0.015 : 0))
  );
  const likes = Math.max(5, Math.round(views * likeRatio * (0.9 + Math.random() * 0.25)));

  // Subscriber conversion curve: high early on so 0 -> 1.000 feels snappy, balanced later
  const baseSubRate =
    state.subscribers < 1_000
      ? 0.145
      : state.subscribers < 25_000
        ? 0.095
        : state.subscribers < 200_000
          ? 0.068
          : 0.048;

  const newSubs = Math.max(
    8,
    Math.round(
      views *
        baseSubRate *
        style.subsMultiplier *
        moodMult *
        evSubsMult *
        (0.88 + Math.random() * 0.26)
    )
  );

  // Ad Revenue: RPM ~ 4.50 € - 18 € depending on size, upgrades, topic CPM + starter creator bonus
  let revenue = 0;
  if (evRevMult > 0) {
    const starterBoost = state.subscribers < 1_000 ? 18 : 0;
    const effectiveRpm = (state.subscribers < 5_000 ? 0.022 : 0.014) * topic.cpmMultiplier * setup.revenueMultiplier;
    revenue = Number(
      ((starterBoost + views * effectiveRpm) * evRevMult * (0.92 + Math.random() * 0.16)).toFixed(2)
    );
  }

  const moodDelta = style.moodDelta + (event ? event.moodDelta : 0);

  return {
    views,
    likes,
    newSubs,
    revenue,
    event,
    moodDelta,
  };
}

export function calculateSponsorPayout(offer: SponsorOffer, subscribers: number): number {
  const scaleFactor = 1 + Math.pow(Math.max(0, subscribers), 0.72) / 14;
  return Math.round((offer.basePayout * scaleFactor) / 5) * 5;
}

export function calculateSleepSummary(
  state: GameState,
  nextTrendingId: string
): DaySummary {
  const videoCount = state.videos.length;
  const setup = getSetupStats(state.ownedUpgrades);

  const passiveViews =
    videoCount === 0
      ? 0
      : Math.round(
          (state.subscribers * 0.14 + videoCount * 45) *
            Math.min(setup.viewsMultiplier, 12) *
            (0.75 + Math.random() * 0.45)
        );
  const passiveSubs =
    passiveViews === 0 ? 0 : Math.max(1, Math.round(passiveViews * 0.035));
  const passiveRevenue =
    passiveViews === 0
      ? 0
      : Number((passiveViews * 0.008 * setup.revenueMultiplier).toFixed(2));

  const trendingTopic =
    VIDEO_TOPICS.find((t) => t.id === nextTrendingId) || VIDEO_TOPICS[0];

  return {
    newDay: state.day + 1,
    passiveViews,
    passiveSubs,
    passiveRevenue,
    trendingTopicName: trendingTopic.name,
  };
}
