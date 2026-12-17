import { useEffect, useRef, useState } from 'react';
import { Flame, Moon, Play, Sparkles, X } from 'lucide-react';
import { ChannelHeader } from './components/ChannelHeader';
import { CommentsPanel } from './components/CommentsPanel';
import { MilestoneModal } from './components/MilestoneModal';
import { ResetModal } from './components/ResetModal';
import { ShopPanel } from './components/ShopPanel';
import { SponsorFeedback, SponsorsPanel } from './components/SponsorsPanel';
import { TrophiesPanel } from './components/TrophiesPanel';
import { VideoStudioPanel } from './components/VideoStudioPanel';
import {
  CREATOR_ROAST_REPLIES,
  MILESTONES,
  VIDEO_TOPICS,
  VIEWER_FOLLOWUPS_HEART,
  VIEWER_FOLLOWUPS_ROAST,
  generateCommentsForVideo,
  pickDailySponsorIds,
  pickRandomTrendingTopicId,
} from './data/gameData';
import {
  ActiveUploadTicker,
  DaySummary,
  GameState,
  MilestoneInfo,
  PublishedVideo,
  SetupUpgrade,
  SponsorOffer,
  TabId,
  VideoStyle,
  VideoTopic,
} from './types/game';
import { formatEuro, formatNumberDE } from './utils/format';
import {
  calculateSleepSummary,
  calculateVideoOutcome,
  getSetupStats,
  getVideoEnergyCost,
} from './utils/simulation';
import { sound } from './utils/sound';

const SAVE_KEY = 'youtuber_simulator_2026_save_v1';

function createInitialState(): GameState {
  return {
    channelName: 'Mein Kanal',
    day: 1,
    subscribers: 0,
    totalViews: 0,
    money: 0,
    energy: 100,
    mood: 72,
    ownedUpgrades: [],
    videos: [],
    comments: [],
    unlockedMilestones: [],
    trendingTopicId: VIDEO_TOPICS[0].id,
    dailySponsorIds: pickDailySponsorIds(0),
    acceptedSponsorsToday: [],
    declinedSponsorsToday: [],
    totalSponsorEarnings: 0,
    soundEnabled: true,
  };
}

function loadSavedState(): GameState {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<GameState>;
    const fallback = createInitialState();
    return {
      ...fallback,
      ...parsed,
      dailySponsorIds:
        Array.isArray(parsed.dailySponsorIds) && parsed.dailySponsorIds.length > 0
          ? parsed.dailySponsorIds
          : fallback.dailySponsorIds,
    };
  } catch {
    return createInitialState();
  }
}

export default function App() {
  const [game, setGame] = useState<GameState>(() => loadSavedState());
  const [activeTab, setActiveTab] = useState<TabId>('studio');
  const [activeTicker, setActiveTicker] = useState<ActiveUploadTicker | null>(null);
  const [milestoneQueue, setMilestoneQueue] = useState<
    { info: MilestoneInfo; isReplay: boolean }[]
  >([]);
  const [daySummary, setDaySummary] = useState<DaySummary | null>(null);
  const [sponsorFeedback, setSponsorFeedback] = useState<SponsorFeedback | null>(null);
  const [showResetModal, setShowResetModal] = useState(false);

  const tickerIntervalRef = useRef<number | null>(null);

  // Sync audio mute preference & persist state
  useEffect(() => {
    sound.enabled = game.soundEnabled;
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(game));
    } catch {
      // ignore storage quota errors
    }
  }, [game]);

  // Clean up running upload ticker on unmount
  useEffect(() => {
    return () => {
      if (tickerIntervalRef.current !== null) {
        window.clearInterval(tickerIntervalRef.current);
      }
    };
  }, []);

  const setupSummary = getSetupStats(game.ownedUpgrades);
  const pendingCommentsCount = game.comments.filter((c) => c.actionTaken === 'none').length;
  const currentMilestoneModal = milestoneQueue[0] || null;

  // Check if any milestone tiers were crossed
  const checkAndTriggerMilestones = (
    nextSubs: number,
    currentlyUnlocked: GameState['unlockedMilestones']
  ) => {
    const newlyUnlocked = MILESTONES.filter(
      (m) => nextSubs >= m.subsRequired && !currentlyUnlocked.includes(m.tier)
    );
    if (newlyUnlocked.length === 0) return { addedTiers: [] as GameState['unlockedMilestones'], bonusCash: 0 };

    sound.milestoneFanfare();
    setMilestoneQueue((prev) => [
      ...prev,
      ...newlyUnlocked.map((info) => ({ info, isReplay: false })),
    ]);

    return {
      addedTiers: newlyUnlocked.map((m) => m.tier),
      bonusCash: newlyUnlocked.reduce((sum, m) => sum + m.rewardCash, 0),
    };
  };

  // Start video production & real-time Live Ticker
  const handleStartUpload = (
    topic: VideoTopic,
    style: VideoStyle,
    customTitle: string
  ) => {
    if (activeTicker) return;
    const cost = getVideoEnergyCost(topic, style, game.ownedUpgrades);
    if (game.energy < cost) return;

    sound.click();

    const outcome = calculateVideoOutcome(game, topic, style);
    const videoId = `vid-${Date.now()}`;

    // Deduct energy immediately
    setGame((prev) => ({
      ...prev,
      energy: Math.max(0, prev.energy - cost),
    }));

    const initialTicker: ActiveUploadTicker = {
      videoId,
      title: customTitle,
      topic,
      style,
      progress: 4,
      targetViews: outcome.views,
      targetLikes: outcome.likes,
      targetSubs: outcome.newSubs,
      targetRevenue: outcome.revenue,
      currentViews: Math.max(1, Math.round(outcome.views * 0.03)),
      currentLikes: Math.max(1, Math.round(outcome.likes * 0.03)),
      currentSubs: Math.max(0, Math.round(outcome.newSubs * 0.02)),
      currentRevenue: 0,
      event: outcome.event,
      eventRevealed: false,
      chartPoints: [0, Math.max(4, Math.round(outcome.views * 0.03))],
    };

    setActiveTicker(initialTicker);

    let step = 1;
    const totalSteps = 22; // ~3.3s brisk exciting live ticker

    if (tickerIntervalRef.current !== null) {
      window.clearInterval(tickerIntervalRef.current);
    }

    tickerIntervalRef.current = window.setInterval(() => {
      step += 1;
      const ratio = Math.min(1, step / totalSteps);
      const eventStep = 9; // Reveal random event around 40%
      const revealed = Boolean(outcome.event && step >= eventStep);

      if (outcome.event && step === eventStep) {
        if (outcome.event.tone === 'negative') {
          sound.strikeAlert();
        } else {
          sound.viralBoost();
        }
      } else if (step % 3 === 0 && step < totalSteps) {
        sound.tickerTick(step);
      }

      // Curve shape: accelerates dramatically if positive event triggers mid-upload
      let curveFactor = Math.pow(ratio, 1.35);
      if (outcome.event && outcome.event.tone !== 'negative') {
        curveFactor =
          step < eventStep
            ? ratio * 0.32
            : 0.14 + Math.pow((step - eventStep) / (totalSteps - eventStep), 1.2) * 0.86;
      }

      const currViews = Math.round(outcome.views * curveFactor);
      const currLikes = Math.round(outcome.likes * curveFactor);
      const currSubs = Math.round(outcome.newSubs * curveFactor);
      const currRevenue =
        revealed && outcome.event?.revenueMultiplier === 0
          ? 0
          : Number((outcome.revenue * curveFactor).toFixed(2));

      setActiveTicker((prev) =>
        prev
          ? {
              ...prev,
              progress: Math.round(ratio * 100),
              currentViews: currViews,
              currentLikes: currLikes,
              currentSubs: currSubs,
              currentRevenue: currRevenue,
              eventRevealed: revealed,
              chartPoints: [...prev.chartPoints, currViews],
            }
          : null
      );

      if (step >= totalSteps) {
        if (tickerIntervalRef.current !== null) {
          window.clearInterval(tickerIntervalRef.current);
          tickerIntervalRef.current = null;
        }

        sound.uploadComplete();

        const published: PublishedVideo = {
          id: videoId,
          day: game.day,
          title: customTitle,
          topicId: topic.id,
          topicName: topic.name,
          category: topic.category,
          styleId: style.id,
          styleName: style.name,
          accentFrom: topic.accentFrom,
          accentTo: topic.accentTo,
          views: outcome.views,
          likes: outcome.likes,
          newSubs: outcome.newSubs,
          revenue: outcome.revenue,
          event: outcome.event,
          timestamp: new Date().toLocaleTimeString('de-DE', {
            hour: '2-digit',
            minute: '2-digit',
          }),
        };

        const newComments = generateCommentsForVideo(
          videoId,
          customTitle,
          topic.id,
          style.id,
          outcome.event,
          outcome.views
        );

        setGame((prev) => {
          const updatedSubs = prev.subscribers + outcome.newSubs;
          const { addedTiers, bonusCash } = checkAndTriggerMilestones(
            updatedSubs,
            prev.unlockedMilestones
          );

          return {
            ...prev,
            subscribers: updatedSubs,
            totalViews: prev.totalViews + outcome.views,
            money: Number((prev.money + outcome.revenue + bonusCash).toFixed(2)),
            mood: Math.max(0, Math.min(100, prev.mood + outcome.moodDelta)),
            videos: [published, ...prev.videos].slice(0, 40),
            comments: [...newComments, ...prev.comments].slice(0, 36),
            unlockedMilestones: [...prev.unlockedMilestones, ...addedTiers],
          };
        });

        setActiveTicker(null);
      }
    }, 150);
  };

  // Interactive Comment Actions (Herz geben / Kontern)
  const handleReactComment = (commentId: string, action: 'heart' | 'roast') => {
    const target = game.comments.find((c) => c.id === commentId);
    if (!target || target.actionTaken !== 'none') return;

    if (action === 'heart') {
      sound.heartPop();
    } else {
      sound.roastSnap();
    }

    const pick = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

    let moodImpact = 3;
    let bonusSubs = 0;
    let creatorReply: string | undefined;
    let viewerFollowUp: string;

    if (action === 'heart') {
      moodImpact = target.archetype === 'fan' ? 4 : target.archetype === 'witzig' ? 3 : 2;
      bonusSubs = Math.max(2, Math.round((game.subscribers * 0.004 + 6) * (target.archetype === 'fan' ? 1.4 : 1)));
      viewerFollowUp = pick(VIEWER_FOLLOWUPS_HEART[target.archetype]);
    } else {
      moodImpact = target.archetype === 'troll' ? 5 : 3;
      bonusSubs = Math.max(3, Math.round((game.subscribers * 0.006 + 10) * (target.archetype === 'troll' ? 1.8 : 1)));
      creatorReply = pick(CREATOR_ROAST_REPLIES[target.archetype]);
      viewerFollowUp = pick(VIEWER_FOLLOWUPS_ROAST[target.archetype]);
    }

    setGame((prev) => {
      const nextSubs = prev.subscribers + bonusSubs;
      const { addedTiers, bonusCash } = checkAndTriggerMilestones(
        nextSubs,
        prev.unlockedMilestones
      );

      return {
        ...prev,
        subscribers: nextSubs,
        money: Number((prev.money + bonusCash).toFixed(2)),
        mood: Math.min(100, prev.mood + moodImpact),
        unlockedMilestones: [...prev.unlockedMilestones, ...addedTiers],
        comments: prev.comments.map((c) =>
          c.id === commentId
            ? {
                ...c,
                actionTaken: action,
                likes: c.likes + (action === 'roast' ? 18 : 7),
                creatorReply,
                viewerFollowUp,
                moodImpact,
                bonusSubs,
              }
            : c
        ),
      };
    });
  };

  // Buy Setup Upgrade
  const handleBuyUpgrade = (upgrade: SetupUpgrade) => {
    if (game.ownedUpgrades.includes(upgrade.id) || game.money < upgrade.price) return;
    sound.cashRegister();
    setGame((prev) => ({
      ...prev,
      money: Number((prev.money - upgrade.price).toFixed(2)),
      ownedUpgrades: [...prev.ownedUpgrades, upgrade.id],
    }));
  };

  // Accept Sponsor Offer
  const handleAcceptSponsor = (offer: SponsorOffer, payout: number) => {
    if (
      game.acceptedSponsorsToday.length >= 2 ||
      game.acceptedSponsorsToday.includes(offer.id) ||
      game.declinedSponsorsToday.includes(offer.id)
    ) {
      return;
    }

    const annoyed = Math.random() < offer.annoyanceChance;
    const moodDelta = annoyed ? offer.moodPenaltyIfAnnoyed : offer.moodBonusIfLiked;
    const subsLost =
      annoyed && offer.subLossPercentIfBacklash > 0
        ? Math.round(game.subscribers * offer.subLossPercentIfBacklash)
        : 0;

    if (annoyed) {
      sound.strikeAlert();
    } else {
      sound.cashRegister();
    }

    setSponsorFeedback({
      brand: offer.brand,
      payout,
      annoyed,
      moodDelta,
      subsLost,
      message: annoyed
        ? `Einige Zuschauer sind genervt: „Schon wieder ${offer.productType}-Werbung im Video?!“`
        : `Stark integriert! Deine Community feiert den ${offer.brand}-Rabattcode.`,
    });

    setGame((prev) => ({
      ...prev,
      money: Number((prev.money + payout).toFixed(2)),
      subscribers: Math.max(0, prev.subscribers - subsLost),
      mood: Math.max(0, Math.min(100, prev.mood + moodDelta)),
      acceptedSponsorsToday: [...prev.acceptedSponsorsToday, offer.id],
      totalSponsorEarnings: Number((prev.totalSponsorEarnings + payout).toFixed(2)),
    }));
  };

  const handleDeclineSponsor = (offerId: string) => {
    sound.click();
    setGame((prev) => ({
      ...prev,
      declinedSponsorsToday: [...prev.declinedSponsorsToday, offerId],
    }));
  };

  // Sleep & Refill Energy (Next Day)
  const handleSleep = () => {
    if (activeTicker) return;
    sound.sleepChime();

    const nextTrendingId = pickRandomTrendingTopicId(game.trendingTopicId);
    const summary = calculateSleepSummary(game, nextTrendingId);

    setDaySummary(summary);
    setSponsorFeedback(null);

    setGame((prev) => {
      const nextSubs = prev.subscribers + summary.passiveSubs;
      const { addedTiers, bonusCash } = checkAndTriggerMilestones(
        nextSubs,
        prev.unlockedMilestones
      );

      return {
        ...prev,
        day: summary.newDay,
        energy: 100,
        subscribers: nextSubs,
        totalViews: prev.totalViews + summary.passiveViews,
        money: Number((prev.money + summary.passiveRevenue + bonusCash).toFixed(2)),
        trendingTopicId: nextTrendingId,
        dailySponsorIds: pickDailySponsorIds(nextSubs),
        acceptedSponsorsToday: [],
        declinedSponsorsToday: [],
        unlockedMilestones: [...prev.unlockedMilestones, ...addedTiers],
      };
    });
  };

  // Full Reset
  const handleConfirmReset = () => {
    if (tickerIntervalRef.current !== null) {
      window.clearInterval(tickerIntervalRef.current);
      tickerIntervalRef.current = null;
    }
    setActiveTicker(null);
    setMilestoneQueue([]);
    setDaySummary(null);
    setSponsorFeedback(null);
    setShowResetModal(false);
    setActiveTab('studio');
    const fresh = createInitialState();
    setGame(fresh);
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch {
      // ignore
    }
  };

  const navItems: { id: TabId; label: string; count?: number }[] = [
    { id: 'studio', label: 'Studio' },
    { id: 'comments', label: 'Kommentare', count: pendingCommentsCount },
    { id: 'shop', label: 'Setup-Shop' },
    { id: 'sponsors', label: 'Sponsoren' },
    { id: 'trophies', label: 'Trophäen', count: game.unlockedMilestones.length },
  ];

  return (
    <div className="min-h-screen bg-[#0D0E12] text-[#F4F5F8] flex flex-col">
      {/* Top Bar — strict 3-zone YouTube Studio contract */}
      <header className="sticky top-0 z-30 border-b border-[#232633] bg-[#0D0E12]/92 backdrop-blur-md">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('studio')}
            className="flex items-center gap-2.5 text-left cursor-pointer whitespace-nowrap shrink-0 group"
          >
            <span className="w-8 h-6 rounded-md bg-[#FF0033] flex items-center justify-center shadow-[0_0_16px_rgba(255,0,51,0.45)] group-hover:bg-[#E0002D] transition-colors">
              <Play className="w-3.5 h-3.5 fill-white text-white ml-0.5" />
            </span>
            <span className="font-display text-base sm:text-lg font-extrabold tracking-tight text-white">
              YOUTUBER SIMULATOR 2026
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Hauptnavigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    sound.click();
                    setActiveTab(item.id);
                  }}
                  className={`relative py-5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive ? 'text-white' : 'text-neutral-400 hover:text-neutral-100'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.count !== undefined && item.count > 0 && (
                    <span className="ml-1.5 font-mono-num text-xs text-[#00E5FF]">
                      ({item.count})
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#FF0033]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action — Schlafen & Energie tanken */}
          <button
            type="button"
            disabled={activeTicker !== null}
            onClick={handleSleep}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1A1E2B] hover:bg-[#242A3C] border border-[#30374D] hover:border-[#00E5FF]/50 disabled:opacity-50 disabled:cursor-not-allowed text-xs sm:text-sm font-semibold text-white transition-all cursor-pointer whitespace-nowrap shrink-0"
          >
            <Moon className="w-4 h-4 text-[#00E5FF]" />
            <span className="hidden sm:inline">Schlafen & Energie tanken</span>
            <span className="sm:hidden">Schlafen</span>
          </button>
        </div>

        {/* Mobile Navigation Strip (only on < md) */}
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#1E212E] px-3 py-1.5 flex items-center gap-1 overflow-x-auto"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  sound.click();
                  setActiveTab(item.id);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#FF0033] text-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {item.label}
                {item.count !== undefined && item.count > 0 ? ` (${item.count})` : ''}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Studio Container */}
      <main className="flex-1 w-full max-w-[1320px] mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Channel Banner + Live Animated Stats */}
        <ChannelHeader
          channelName={game.channelName}
          onChannelNameChange={(name) => setGame((prev) => ({ ...prev, channelName: name }))}
          day={game.day}
          subscribers={game.subscribers}
          totalViews={game.totalViews}
          money={game.money}
          energy={game.energy}
          mood={game.mood}
          setupTierName={setupSummary.tierName}
          unlockedMilestones={game.unlockedMilestones}
          soundEnabled={game.soundEnabled}
          onToggleSound={() =>
            setGame((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
          }
          onRequestReset={() => setShowResetModal(true)}
          onOpenTrophies={() => {
            sound.click();
            setActiveTab('trophies');
          }}
        />

        {/* Morning Summary Banner after Sleeping */}
        {daySummary && (
          <div className="rounded-2xl border border-[#00E5FF]/35 bg-[#101C24] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 animate-ticker-pop">
            <div className="flex items-start sm:items-center gap-3 text-xs sm:text-sm">
              <Sparkles className="w-4 h-4 text-[#00E5FF] shrink-0 mt-0.5 sm:mt-0" />
              <div className="text-neutral-100">
                <span className="font-bold text-white">Guten Morgen, Tag {daySummary.newDay}!</span>{' '}
                Energie wieder bei 100 %.{' '}
                {daySummary.passiveViews > 0 ? (
                  <>
                    Über Nacht:{' '}
                    <span className="font-mono-num text-[#00E5FF]">
                      +{formatNumberDE(daySummary.passiveViews)} Aufrufe
                    </span>
                    ,{' '}
                    <span className="font-mono-num text-white">
                      +{formatNumberDE(daySummary.passiveSubs)} Abos
                    </span>
                    ,{' '}
                    <span className="font-mono-num text-emerald-400">
                      +{formatEuro(daySummary.passiveRevenue)}
                    </span>
                    .{' '}
                  </>
                ) : null}
                <span className="inline-flex items-center gap-1 text-amber-300 font-medium">
                  <Flame className="w-3.5 h-3.5 inline" />
                  Heute im Trend: {daySummary.trendingTopicName} (+40 %)
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDaySummary(null)}
              aria-label="Tagesbericht schließen"
              className="p-1 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Active Workspace View */}
        {activeTab === 'studio' && (
          <VideoStudioPanel
            channelName={game.channelName}
            energy={game.energy}
            ownedUpgrades={game.ownedUpgrades}
            trendingTopicId={game.trendingTopicId}
            activeTicker={activeTicker}
            videos={game.videos}
            comments={game.comments}
            viewsMultiplier={setupSummary.viewsMultiplier}
            onStartUpload={handleStartUpload}
            onReactComment={handleReactComment}
            onSleep={handleSleep}
            onOpenCommentsTab={() => {
              sound.click();
              setActiveTab('comments');
            }}
          />
        )}

        {activeTab === 'comments' && (
          <CommentsPanel
            comments={game.comments}
            channelName={game.channelName}
            onReactComment={handleReactComment}
          />
        )}

        {activeTab === 'shop' && (
          <ShopPanel
            money={game.money}
            ownedUpgrades={game.ownedUpgrades}
            setupSummary={setupSummary}
            onBuyUpgrade={handleBuyUpgrade}
          />
        )}

        {activeTab === 'sponsors' && (
          <SponsorsPanel
            day={game.day}
            subscribers={game.subscribers}
            dailySponsorIds={game.dailySponsorIds}
            acceptedSponsorsToday={game.acceptedSponsorsToday}
            declinedSponsorsToday={game.declinedSponsorsToday}
            totalSponsorEarnings={game.totalSponsorEarnings}
            lastFeedback={sponsorFeedback}
            onAcceptSponsor={handleAcceptSponsor}
            onDeclineSponsor={handleDeclineSponsor}
            onSleep={handleSleep}
          />
        )}

        {activeTab === 'trophies' && (
          <TrophiesPanel
            channelName={game.channelName}
            subscribers={game.subscribers}
            unlockedMilestones={game.unlockedMilestones}
            onReplayCelebration={(milestone) => {
              sound.milestoneFanfare();
              setMilestoneQueue((prev) => [...prev, { info: milestone, isReplay: true }]);
            }}
          />
        )}
      </main>

      {/* Quiet minimal footer */}
      <footer className="border-t border-[#1C1F2A] py-4 px-6 text-center text-xs text-neutral-500">
        YOUTUBER SIMULATOR 2026 · Fortschritt wird automatisch lokal im Browser gespeichert
      </footer>

      {/* Play Button Milestone Celebration Modal */}
      {currentMilestoneModal && (
        <MilestoneModal
          milestone={currentMilestoneModal.info}
          channelName={game.channelName}
          isReplay={currentMilestoneModal.isReplay}
          onClose={() => setMilestoneQueue((prev) => prev.slice(1))}
        />
      )}

      {/* Reset Confirmation Modal */}
      {showResetModal && (
        <ResetModal
          onCancel={() => setShowResetModal(false)}
          onConfirm={handleConfirmReset}
        />
      )}
    </div>
  );
}
