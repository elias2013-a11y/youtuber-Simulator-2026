import { useState } from 'react';
import { Award, CheckCircle2, Lock, Sparkles } from 'lucide-react';
import { MILESTONES } from '../data/gameData';
import { MilestoneInfo, MilestoneTier } from '../types/game';
import { formatEuro, formatNumberDE } from '../utils/format';

interface TrophiesPanelProps {
  channelName: string;
  subscribers: number;
  unlockedMilestones: MilestoneTier[];
  onReplayCelebration: (milestone: MilestoneInfo) => void;
}

export function TrophiesPanel({
  channelName,
  subscribers,
  unlockedMilestones,
  onReplayCelebration,
}: TrophiesPanelProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#262936] bg-[#14161D] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-white">
            YouTube Play Button Trophäen
          </h2>
          <p className="text-xs text-neutral-400 mt-1">
            Knacke die großen Abonnenten-Meilensteine (1.000, 100.000 und 1.000.000 Abos), um alle digitalen Creator Awards freizuschalten.
          </p>
        </div>
        <div className="text-right shrink-0">
          <div className="text-[11px] text-neutral-400">Freigeschaltet</div>
          <div className="font-mono-num text-xl font-bold text-white">
            {unlockedMilestones.length} / {MILESTONES.length}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {MILESTONES.map((milestone) => {
          const isUnlocked = unlockedMilestones.includes(milestone.tier);
          const progress = Math.min(100, (subscribers / milestone.subsRequired) * 100);
          const hasImgError = failedImages[milestone.tier];

          return (
            <article
              key={milestone.tier}
              className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-all ${
                isUnlocked
                  ? 'bg-[#151822] border-white/20'
                  : 'bg-[#12141B] border-[#232633]'
              }`}
              style={
                isUnlocked
                  ? { boxShadow: `0 16px 40px -24px ${milestone.glowColor}` }
                  : undefined
              }
            >
              {/* Play Button Artwork */}
              <div className="relative aspect-square w-full bg-[#0A0B0F] overflow-hidden">
                {!hasImgError ? (
                  <img
                    src={milestone.imagePath}
                    alt={milestone.name}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [milestone.tier]: true }))
                    }
                    className={`w-full h-full object-cover transition-all duration-500 ${
                      isUnlocked ? 'opacity-100 scale-100' : 'opacity-25 grayscale scale-95'
                    }`}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1B1F2C] to-[#0D0E12]">
                    <Award
                      className="w-16 h-16"
                      style={{ color: isUnlocked ? milestone.accentColor : '#475569' }}
                    />
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#151822] via-transparent to-transparent" />

                {!isUnlocked && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/35">
                    <div className="w-12 h-12 rounded-full bg-[#14161D]/90 border border-white/15 flex items-center justify-center">
                      <Lock className="w-5 h-5 text-neutral-300" />
                    </div>
                    <span className="mt-2 font-mono-num text-xs font-semibold text-neutral-200">
                      {formatNumberDE(milestone.subsRequired)} Abos benötigt
                    </span>
                  </div>
                )}

                {isUnlocked && (
                  <div className="absolute bottom-3 inset-x-4 text-center">
                    <div className="inline-block px-3 py-1 rounded-md bg-black/75 border border-white/15 backdrop-blur-sm">
                      <div className="text-[10px] text-neutral-400">Verliehen an</div>
                      <div className="font-display text-xs font-bold text-white truncate max-w-[200px]">
                        {channelName || 'Dein Kanal'}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Details & Progress */}
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className="font-display text-lg font-bold"
                      style={{ color: isUnlocked ? milestone.accentColor : '#E5E7EB' }}
                    >
                      {milestone.name}
                    </h3>
                    <span className="font-mono-num text-xs font-semibold text-neutral-300">
                      {formatNumberDE(milestone.subsRequired)} Abos
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-neutral-400 leading-relaxed">
                    {milestone.subtitle}
                  </p>
                  <div className="mt-2.5 text-xs text-emerald-400 font-medium">
                    Meilenstein-Prämie: +{formatEuro(milestone.rewardCash)}
                  </div>
                </div>

                <div>
                  {isUnlocked ? (
                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/10">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" />
                        Freigeschaltet
                      </span>
                      <button
                        type="button"
                        onClick={() => onReplayCelebration(milestone)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-medium text-white transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#00E5FF]" />
                        Feier ansehen
                      </button>
                    </div>
                  ) : (
                    <div className="pt-2">
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="text-neutral-400">Fortschritt</span>
                        <span className="font-mono-num text-neutral-200">
                          {formatNumberDE(Math.min(subscribers, milestone.subsRequired))} /{' '}
                          {formatNumberDE(milestone.subsRequired)} ({progress.toFixed(1).replace('.', ',')} %)
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-[#242836] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${progress}%`,
                            backgroundColor: milestone.accentColor,
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
