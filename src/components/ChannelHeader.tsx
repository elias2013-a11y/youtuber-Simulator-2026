import { useState } from 'react';
import {
  Award,
  BatteryCharging,
  Eye,
  Heart,
  Pencil,
  RotateCcw,
  Users,
  Volume2,
  VolumeX,
  Wallet,
} from 'lucide-react';
import { ASSETS, MILESTONES } from '../data/gameData';
import { MilestoneTier } from '../types/game';
import {
  formatNumberDE,
  getEnergyDescriptor,
  getMoodDescriptor,
  toChannelHandle,
} from '../utils/format';
import { AnimatedNumber } from './AnimatedNumber';

interface ChannelHeaderProps {
  channelName: string;
  onChannelNameChange: (name: string) => void;
  day: number;
  subscribers: number;
  totalViews: number;
  money: number;
  energy: number;
  mood: number;
  setupTierName: string;
  unlockedMilestones: MilestoneTier[];
  soundEnabled: boolean;
  onToggleSound: () => void;
  onRequestReset: () => void;
  onOpenTrophies: () => void;
}

export function ChannelHeader({
  channelName,
  onChannelNameChange,
  day,
  subscribers,
  totalViews,
  money,
  energy,
  mood,
  setupTierName,
  unlockedMilestones,
  soundEnabled,
  onToggleSound,
  onRequestReset,
  onOpenTrophies,
}: ChannelHeaderProps) {
  const [bannerError, setBannerError] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const energyInfo = getEnergyDescriptor(energy);
  const moodInfo = getMoodDescriptor(mood);

  const nextMilestone = MILESTONES.find((m) => !unlockedMilestones.includes(m.tier));
  const milestoneProgress = nextMilestone
    ? Math.min(100, (subscribers / nextMilestone.subsRequired) * 100)
    : 100;

  return (
    <section className="relative overflow-hidden rounded-2xl border border-[#262936] bg-[#14161D]">
      {/* Channel Banner Backdrop */}
      <div className="relative h-36 sm:h-40 w-full overflow-hidden">
        {!bannerError ? (
          <img
            src={ASSETS.banner}
            alt="YouTube Studio Kanal-Banner"
            referrerPolicy="no-referrer"
            onError={() => setBannerError(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-r from-[#1A1016] via-[#131824] to-[#0D1A24]" />
        )}
        {/* Measured scrim for crisp WCAG AA legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#14161D] via-[#14161D]/65 to-black/35" />

        {/* Top-right utility actions inside banner */}
        <div className="absolute top-3 right-3 sm:top-4 sm:right-4 flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Ton stummschalten' : 'Ton aktivieren'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D0E12]/80 hover:bg-[#1B1E28] border border-white/10 text-xs font-medium text-neutral-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-[#00E5FF]" /> : <VolumeX className="w-3.5 h-3.5 text-neutral-400" />}
            <span className="hidden sm:inline">{soundEnabled ? 'Sound an' : 'Stumm'}</span>
          </button>
          <button
            type="button"
            onClick={onRequestReset}
            aria-label="Spielstand zurücksetzen"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D0E12]/80 hover:bg-red-950/70 border border-white/10 hover:border-red-500/40 text-xs font-medium text-neutral-300 hover:text-red-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Neustart</span>
          </button>
        </div>

        {/* Channel Identity Row anchored to bottom of banner */}
        <div className="absolute inset-x-0 bottom-0 px-5 sm:px-6 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            {/* Avatar */}
            <div className="relative shrink-0">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full p-[2px] bg-gradient-to-tr from-[#FF0033] via-[#FF4D6D] to-[#00E5FF] shadow-lg">
                {!avatarError ? (
                  <img
                    src={ASSETS.avatar}
                    alt="Kanal-Avatar"
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarError(true)}
                    className="w-full h-full rounded-full object-cover bg-[#14161D]"
                  />
                ) : (
                  <div className="w-full h-full rounded-full bg-[#1C1F2B] flex items-center justify-center font-display font-bold text-xl text-white">
                    {(channelName.trim() || 'YT').slice(0, 2).toUpperCase()}
                  </div>
                )}
              </div>
            </div>

            {/* Editable Channel Name + Clean Metadata */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 group max-w-md">
                <label htmlFor="channel-name-input" className="sr-only">
                  Kanalname bearbeiten
                </label>
                <input
                  id="channel-name-input"
                  type="text"
                  maxLength={28}
                  value={channelName}
                  onChange={(e) => onChannelNameChange(e.target.value)}
                  placeholder="Dein Kanalname..."
                  className="w-full max-w-[260px] sm:max-w-[320px] bg-transparent hover:bg-white/5 focus:bg-[#0D0E12]/90 border border-transparent hover:border-white/15 focus:border-[#FF0033] rounded-lg px-2 py-0.5 -ml-2 font-display text-xl sm:text-2xl font-bold tracking-tight text-white outline-none transition-colors truncate"
                />
                <Pencil className="w-3.5 h-3.5 text-neutral-400 shrink-0 pointer-events-none group-hover:text-white transition-colors" />
              </div>

              <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-neutral-300">
                <span className="font-mono-num text-neutral-400">{toChannelHandle(channelName)}</span>
                <span aria-hidden="true" className="text-neutral-600">·</span>
                <span>Tag {day}</span>
                <span aria-hidden="true" className="text-neutral-600">·</span>
                <span>Setup: {setupTierName}</span>
              </div>
            </div>
          </div>

          {/* Unlocked Play Buttons Quick Bar */}
          <button
            type="button"
            onClick={onOpenTrophies}
            className="hidden md:flex items-center gap-3 px-3.5 py-2 rounded-xl bg-[#0D0E12]/75 hover:bg-[#1A1D27] border border-white/10 transition-colors cursor-pointer shrink-0"
          >
            <Award className="w-4 h-4 text-[#F59E0B] shrink-0" />
            <div className="text-left">
              <div className="text-[11px] text-neutral-400 leading-tight">
                {nextMilestone ? `Nächster Play Button` : 'Alle Play Buttons freigeschaltet'}
              </div>
              <div className="text-xs font-medium text-white flex items-center gap-2 mt-0.5">
                <span className="whitespace-nowrap">
                  {nextMilestone
                    ? `${nextMilestone.name} (${formatNumberDE(nextMilestone.subsRequired)})`
                    : 'Diamant-Legende 2026'}
                </span>
                <span className="font-mono-num text-[#00E5FF]">{Math.floor(milestoneProgress)}%</span>
              </div>
              <div className="mt-1 w-44 h-1 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${milestoneProgress}%`,
                    backgroundColor: nextMilestone ? nextMilestone.accentColor : '#00E5FF',
                  }}
                />
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Live Stats Strip — 5 clean structured columns with subtle hairline dividers */}
      <div className="grid grid-cols-2 lg:grid-cols-5 divide-y lg:divide-y-0 lg:divide-x divide-[#262936] border-t border-[#262936]">
        {/* Abonnenten */}
        <div className="px-5 py-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-neutral-400">
            <span>Abonnenten</span>
            <Users className="w-3.5 h-3.5 text-[#FF0033]" />
          </div>
          <div className="mt-1.5 text-2xl sm:text-[26px] font-bold tracking-tight text-white">
            <AnimatedNumber value={subscribers} format="integer" />
          </div>
          <div className="mt-1 text-[11px] text-neutral-400 truncate">
            {unlockedMilestones.length === 0
              ? 'Ziel: 1.000 (Silber)'
              : unlockedMilestones.length === 1
                ? 'Silber erreicht · Ziel: 100.000'
                : unlockedMilestones.length === 2
                  ? 'Gold erreicht · Ziel: 1.000.000'
                  : 'Alle 3 Play Buttons erreicht'}
          </div>
        </div>

        {/* Aufrufe gesamt */}
        <div className="px-5 py-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-neutral-400">
            <span>Aufrufe gesamt</span>
            <Eye className="w-3.5 h-3.5 text-[#00E5FF]" />
          </div>
          <div className="mt-1.5 text-2xl sm:text-[26px] font-bold tracking-tight text-white">
            <AnimatedNumber value={totalViews} format="compact" />
          </div>
          <div className="mt-1 text-[11px] text-neutral-400">
            Kanal-Reichweite live
          </div>
        </div>

        {/* Kontostand */}
        <div className="px-5 py-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-neutral-400">
            <span>Kontostand</span>
            <Wallet className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="mt-1.5 text-2xl sm:text-[26px] font-bold tracking-tight text-emerald-400">
            <AnimatedNumber value={money} format="euro" />
          </div>
          <div className="mt-1 text-[11px] text-neutral-400">
            AdSense & Sponsoren
          </div>
        </div>

        {/* Energie-Balken */}
        <div className="px-5 py-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-neutral-400">
            <span>Energie</span>
            <BatteryCharging className={`w-3.5 h-3.5 ${energyInfo.colorClass}`} />
          </div>
          <div className="mt-1.5 flex items-baseline justify-between gap-2">
            <span className="font-mono-num text-xl sm:text-2xl font-bold text-white">
              {Math.round(energy)} %
            </span>
            <span className={`text-xs font-medium ${energyInfo.colorClass}`}>
              {energyInfo.label}
            </span>
          </div>
          <div className="mt-2 h-2 w-full rounded-full bg-[#242836] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${Math.max(0, Math.min(100, energy))}%`,
                backgroundColor: energyInfo.barColor,
              }}
            />
          </div>
        </div>

        {/* Community-Stimmung */}
        <div className="px-5 py-4 col-span-2 lg:col-span-1 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-neutral-400">
            <span>Community-Stimmung</span>
            <Heart className={`w-3.5 h-3.5 ${moodInfo.colorClass}`} />
          </div>
          <div className="mt-1.5 flex items-baseline justify-between gap-2">
            <span className="font-mono-num text-xl sm:text-2xl font-bold text-white">
              {Math.round(mood)} %
            </span>
            <span className={`text-xs font-medium ${moodInfo.colorClass}`}>
              {moodInfo.label}
            </span>
          </div>
          <div className="mt-2 h-2 w-full rounded-full bg-[#242836] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${Math.max(0, Math.min(100, mood))}%`,
                backgroundColor: moodInfo.barColor,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
