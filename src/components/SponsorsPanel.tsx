import { AlertTriangle, CheckCircle2, Handshake, Moon, ShieldCheck, X } from 'lucide-react';
import { SPONSOR_OFFERS } from '../data/gameData';
import { SponsorOffer } from '../types/game';
import { formatEuro } from '../utils/format';
import { calculateSponsorPayout } from '../utils/simulation';

export interface SponsorFeedback {
  brand: string;
  payout: number;
  annoyed: boolean;
  message: string;
  moodDelta: number;
  subsLost: number;
}

interface SponsorsPanelProps {
  day: number;
  subscribers: number;
  dailySponsorIds: string[];
  acceptedSponsorsToday: string[];
  declinedSponsorsToday: string[];
  totalSponsorEarnings: number;
  lastFeedback: SponsorFeedback | null;
  onAcceptSponsor: (offer: SponsorOffer, payout: number) => void;
  onDeclineSponsor: (offerId: string) => void;
  onSleep: () => void;
}

const MAX_SPONSORS_PER_DAY = 2;

export function SponsorsPanel({
  day,
  subscribers,
  dailySponsorIds,
  acceptedSponsorsToday,
  declinedSponsorsToday,
  totalSponsorEarnings,
  lastFeedback,
  onAcceptSponsor,
  onDeclineSponsor,
  onSleep,
}: SponsorsPanelProps) {
  const dailyOffers = dailySponsorIds
    .map((id) => SPONSOR_OFFERS.find((s) => s.id === id))
    .filter((s): s is SponsorOffer => Boolean(s));

  const remainingSlots = Math.max(0, MAX_SPONSORS_PER_DAY - acceptedSponsorsToday.length);

  return (
    <div className="space-y-6">
      {/* Header & Daily Capacity */}
      <section className="rounded-2xl border border-[#262936] bg-[#14161D] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-white">
            Sponsoren-Angebote · Tag {day}
          </h2>
          <p className="text-xs text-neutral-400 mt-1">
            Lukrative Werbedeals bringen sofort Geld aufs Konto – achte aber auf das Risiko, damit deine Zuschauer nicht genervt abspringen.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 shrink-0">
          <div>
            <div className="text-[11px] text-neutral-400">Freie Deals heute</div>
            <div className="font-mono-num text-lg font-bold text-[#00E5FF]">
              {remainingSlots} / {MAX_SPONSORS_PER_DAY}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-neutral-400">Sponsoren-Einnahmen gesamt</div>
            <div className="font-mono-num text-lg font-bold text-emerald-400">
              {formatEuro(totalSponsorEarnings)}
            </div>
          </div>
          <button
            type="button"
            onClick={onSleep}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1E2230] hover:bg-[#282D40] border border-[#343A50] text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Moon className="w-4 h-4 text-[#00E5FF]" />
            Schlafen für neue Angebote
          </button>
        </div>
      </section>

      {/* Latest Sponsor Reaction Feedback */}
      {lastFeedback && (
        <div
          className={`rounded-2xl border p-4 flex items-start gap-3 animate-ticker-pop ${
            lastFeedback.annoyed
              ? 'bg-[#261316] border-amber-500/40 text-amber-50'
              : 'bg-[#10241A] border-emerald-500/40 text-emerald-50'
          }`}
        >
          {lastFeedback.annoyed ? (
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          )}
          <div className="text-sm">
            <div className="font-semibold">
              {lastFeedback.brand} · +{formatEuro(lastFeedback.payout)} überwiesen
            </div>
            <p className="text-xs opacity-90 mt-0.5 leading-relaxed">
              {lastFeedback.message}{' '}
              <span className="font-mono-num font-semibold">
                ({lastFeedback.moodDelta >= 0 ? `+${lastFeedback.moodDelta}` : lastFeedback.moodDelta} % Stimmung
                {lastFeedback.subsLost > 0 ? ` · -${lastFeedback.subsLost} Abos` : ''})
              </span>
            </p>
          </div>
        </div>
      )}

      {/* Sponsor Offers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {dailyOffers.map((offer) => {
          const payout = calculateSponsorPayout(offer, subscribers);
          const isAccepted = acceptedSponsorsToday.includes(offer.id);
          const isDeclined = declinedSponsorsToday.includes(offer.id);
          const canAccept = !isAccepted && !isDeclined && remainingSlots > 0;

          return (
            <article
              key={offer.id}
              className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                isAccepted
                  ? 'bg-[#111917] border-emerald-500/35'
                  : isDeclined
                    ? 'bg-[#111217] border-[#21242F] opacity-60'
                    : 'bg-[#14161D] border-[#262936] hover:border-[#363B4F]'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center font-display font-bold text-sm text-white shrink-0"
                      style={{
                        backgroundColor: `${offer.accentColor}22`,
                        border: `1px solid ${offer.accentColor}55`,
                        color: offer.accentColor,
                      }}
                    >
                      <Handshake className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-white">
                        {offer.brand}
                      </h3>
                      <div className="text-xs text-neutral-400">
                        {offer.productType}
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-[11px] text-neutral-400">Sofort-Gage</div>
                    <div className="font-mono-num text-lg font-bold text-emerald-400">
                      +{formatEuro(payout)}
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-xs text-neutral-300 leading-relaxed">
                  {offer.pitch}
                </p>

                {/* Risk & Mood Stats as clean text */}
                <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                  <span
                    className={`inline-flex items-center gap-1 font-medium ${
                      offer.riskLabel === 'Sicher'
                        ? 'text-emerald-400'
                        : offer.riskLabel === 'Mittel'
                          ? 'text-amber-400'
                          : 'text-red-400'
                    }`}
                  >
                    {offer.riskLabel === 'Sicher' ? (
                      <ShieldCheck className="w-3.5 h-3.5" />
                    ) : (
                      <AlertTriangle className="w-3.5 h-3.5" />
                    )}
                    Risiko: {offer.riskLabel}
                  </span>
                  <span aria-hidden="true" className="text-neutral-600">·</span>
                  <span className="text-neutral-400">
                    Nerv-Chance: <span className="font-mono-num text-neutral-200">{Math.round(offer.annoyanceChance * 100)} %</span>
                  </span>
                  <span aria-hidden="true" className="text-neutral-600">·</span>
                  <span className="text-neutral-400">
                    Bei Ärger: <span className="font-mono-num text-amber-300">{offer.moodPenaltyIfAnnoyed} % Stimmung</span>
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between gap-2">
                {isAccepted ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    Deal heute abgeschlossen
                  </span>
                ) : isDeclined ? (
                  <span className="text-xs text-neutral-500">Angebot abgelehnt</span>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => onDeclineSponsor(offer.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1A1D27] hover:bg-[#252938] text-xs font-medium text-neutral-300 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <X className="w-3.5 h-3.5" />
                      Ablehnen
                    </button>
                    <button
                      type="button"
                      disabled={!canAccept}
                      onClick={() => onAcceptSponsor(offer, payout)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                        canAccept
                          ? 'bg-emerald-500 hover:bg-emerald-400 text-[#071A10] cursor-pointer'
                          : 'bg-[#1D202B] text-neutral-500 cursor-not-allowed'
                      }`}
                    >
                      {remainingSlots === 0 ? 'Tageslimit erreicht' : 'Deal annehmen'}
                    </button>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
