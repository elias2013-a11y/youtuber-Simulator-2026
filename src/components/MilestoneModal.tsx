import { useState, CSSProperties } from 'react';
import { Award, Sparkles, X } from 'lucide-react';
import { MilestoneInfo } from '../types/game';
import { formatEuro, formatNumberDE } from '../utils/format';

interface MilestoneModalProps {
  milestone: MilestoneInfo;
  channelName: string;
  isReplay?: boolean;
  onClose: () => void;
}

const CONFETTI_PIECES = Array.from({ length: 24 }, (_, idx) => {
  const colors = ['#FF0033', '#00E5FF', '#F59E0B', '#22C55E', '#FFFFFF', '#E879F9'];
  return {
    id: idx,
    left: `${(idx * 4.2 + 2) % 96}%`,
    color: colors[idx % colors.length],
    delay: `${(idx % 7) * 0.24}s`,
    dur: `${2.0 + (idx % 5) * 0.35}s`,
    tx: `${(idx % 2 === 0 ? 1 : -1) * (10 + (idx % 4) * 14)}px`,
    txEnd: `${(idx % 2 === 0 ? -1 : 1) * (25 + (idx % 5) * 18)}px`,
    size: idx % 3 === 0 ? 10 : 7,
  };
});

export function MilestoneModal({
  milestone,
  channelName,
  isReplay = false,
  onClose,
}: MilestoneModalProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="milestone-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
    >
      {/* Celebratory Confetti Layer */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        {CONFETTI_PIECES.map((piece) => (
          <span
            key={piece.id}
            className="absolute top-0 rounded-sm animate-confetti"
            style={
              {
                left: piece.left,
                width: `${piece.size}px`,
                height: `${piece.size * 1.4}px`,
                backgroundColor: piece.color,
                '--delay': piece.delay,
                '--dur': piece.dur,
                '--tx': piece.tx,
                '--tx-end': piece.txEnd,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Modal Card */}
      <div
        className="relative w-full max-w-lg rounded-3xl border border-white/15 bg-[#13151E] overflow-hidden animate-modal-enter"
        style={{
          boxShadow: `0 0 90px -15px ${milestone.glowColor}`,
        }}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Fenster schließen"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 border border-white/15 flex items-center justify-center text-neutral-300 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Top Spotlight & Play Button Display */}
        <div className="relative pt-8 pb-6 px-6 text-center bg-gradient-to-b from-white/[0.06] to-transparent">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#00E5FF]">
            <Sparkles className="w-4 h-4" />
            <span>MEILENSTEIN GEKNACKT · {formatNumberDE(milestone.subsRequired)} ABONNENTEN</span>
          </div>

          <h2
            id="milestone-modal-title"
            className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight"
            style={{ color: milestone.accentColor }}
          >
            {milestone.name}
          </h2>

          {/* Floating High-Res Play Button Artwork */}
          <div className="relative mx-auto mt-6 w-56 h-56 sm:w-64 sm:h-64 rounded-2xl overflow-hidden border border-white/20 shadow-2xl animate-trophy-float">
            {!imgError ? (
              <img
                src={milestone.imagePath}
                alt={milestone.name}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-[#191D29] flex items-center justify-center">
                <Award className="w-20 h-20" style={{ color: milestone.accentColor }} />
              </div>
            )}
            {/* Subtle metallic shimmer sweep */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent w-1/2 animate-shimmer"
              aria-hidden="true"
            />
          </div>

          {/* Engraved Channel Name Plaque */}
          <div className="mt-5 inline-block px-5 py-2 rounded-xl bg-[#0B0C11] border border-white/10">
            <div className="text-[11px] text-neutral-400">Offiziell verliehen an</div>
            <div className="font-display text-lg font-bold text-white">
              {channelName || 'Dein Kanal'}
            </div>
          </div>

          <p className="mt-4 text-sm text-neutral-300 max-w-sm mx-auto leading-relaxed">
            {milestone.subtitle}
          </p>

          {!isReplay && (
            <div className="mt-3 font-mono-num text-sm font-semibold text-emerald-400">
              Meilenstein-Bonus: +{formatEuro(milestone.rewardCash)} gutgeschrieben!
            </div>
          )}
        </div>

        {/* Footer CTA */}
        <div className="px-6 pb-6 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-3.5 px-6 rounded-xl bg-[#FF0033] hover:bg-[#E0002D] text-sm font-bold text-white transition-colors cursor-pointer shadow-[0_8px_24px_-6px_rgba(255,0,51,0.55)]"
          >
            {isReplay ? 'Zurück zur Trophäen-Vitrine' : 'Award einsammeln & weiter durchstarten'}
          </button>
        </div>
      </div>
    </div>
  );
}
