import {
  Building2,
  Camera,
  Check,
  Crown,
  Lamp,
  Mic,
  Monitor,
  Palette,
  Scissors,
  Sliders,
  UserCheck,
} from 'lucide-react';
import { SETUP_UPGRADES } from '../data/gameData';
import { SetupUpgrade } from '../types/game';
import { formatEuro } from '../utils/format';
import { SetupSummary } from '../utils/simulation';

interface ShopPanelProps {
  money: number;
  ownedUpgrades: string[];
  setupSummary: SetupSummary;
  onBuyUpgrade: (upgrade: SetupUpgrade) => void;
}

function UpgradeIcon({ iconKey, owned }: { iconKey: SetupUpgrade['iconKey']; owned: boolean }) {
  const cls = `w-5 h-5 ${owned ? 'text-emerald-400' : 'text-[#00E5FF]'}`;
  switch (iconKey) {
    case 'mic':
      return <Mic className={cls} />;
    case 'lamp':
      return <Lamp className={cls} />;
    case 'scissors':
      return <Scissors className={cls} />;
    case 'monitor':
      return <Monitor className={cls} />;
    case 'camera':
      return <Camera className={cls} />;
    case 'sliders':
      return <Sliders className={cls} />;
    case 'user-check':
      return <UserCheck className={cls} />;
    case 'palette':
      return <Palette className={cls} />;
    case 'building':
      return <Building2 className={cls} />;
    case 'crown':
      return <Crown className={cls} />;
  }
}

export function ShopPanel({
  money,
  ownedUpgrades,
  setupSummary,
  onBuyUpgrade,
}: ShopPanelProps) {
  return (
    <div className="space-y-6">
      {/* Current Setup Overview Strip */}
      <section className="rounded-2xl border border-[#262936] bg-[#14161D] p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-white">
              Setup-Upgrade-Shop
            </h2>
            <p className="text-xs text-neutral-400 mt-1">
              Investiere deine YouTube-Einnahmen in besseres Equipment & Team – für massiv mehr Aufrufe und weniger Energieverbrauch.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 sm:gap-6 shrink-0">
            <div>
              <div className="text-[11px] text-neutral-400">Aufruf-Faktor</div>
              <div className="font-mono-num text-lg font-bold text-[#00E5FF]">
                x{setupSummary.viewsMultiplier.toLocaleString('de-DE')}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-neutral-400">Energie-Bonus</div>
              <div className="font-mono-num text-lg font-bold text-white">
                -{Math.round(setupSummary.energyReduction * 0.55)} %
              </div>
            </div>
            <div>
              <div className="text-[11px] text-neutral-400">RPM-Faktor</div>
              <div className="font-mono-num text-lg font-bold text-emerald-400">
                x{setupSummary.revenueMultiplier.toLocaleString('de-DE')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upgrade Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SETUP_UPGRADES.map((upgrade) => {
          const isOwned = ownedUpgrades.includes(upgrade.id);
          const canAfford = money >= upgrade.price;
          const missing = Math.max(0, upgrade.price - money);
          const viewBoostDelta = Number((upgrade.viewsMultiplier - 1).toFixed(1));

          return (
            <article
              key={upgrade.id}
              className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                isOwned
                  ? 'bg-[#111917] border-emerald-500/35'
                  : 'bg-[#14161D] border-[#262936] hover:border-[#363B4F]'
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
                    isOwned
                      ? 'bg-emerald-500/15 border-emerald-500/35'
                      : 'bg-[#1C202E] border-[#2D3346]'
                  }`}
                >
                  <UpgradeIcon iconKey={upgrade.iconKey} owned={isOwned} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-white truncate">
                      {upgrade.name}
                    </h3>
                    <span className="text-xs text-neutral-400 shrink-0">
                      {upgrade.category}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-neutral-400 leading-relaxed">
                    {upgrade.description}
                  </p>

                  {/* Unboxed clean metadata boosts */}
                  <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium">
                    <span className="text-[#00E5FF] font-mono-num">
                      +{viewBoostDelta.toLocaleString('de-DE')}x Aufrufe
                    </span>
                    <span aria-hidden="true" className="text-neutral-600">·</span>
                    <span className="text-neutral-200 font-mono-num">
                      -{Math.max(1, Math.round(upgrade.energyReduction * 0.55))} % Energie/Video
                    </span>
                    <span aria-hidden="true" className="text-neutral-600">·</span>
                    <span className="text-emerald-400 font-mono-num">
                      +{Math.round(upgrade.revenueBonus * 100)} % Einnahmen
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between gap-3">
                <div className="font-mono-num text-base font-bold text-white">
                  {formatEuro(upgrade.price)}
                </div>

                {isOwned ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                    <Check className="w-4 h-4" />
                    Im Studio installiert
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={!canAfford}
                    onClick={() => onBuyUpgrade(upgrade)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                      canAfford
                        ? 'bg-[#FF0033] hover:bg-[#E0002D] text-white cursor-pointer'
                        : 'bg-[#1D202B] text-neutral-500 cursor-not-allowed'
                    }`}
                  >
                    {canAfford ? 'Kaufen' : `Noch ${formatEuro(missing)}`}
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
