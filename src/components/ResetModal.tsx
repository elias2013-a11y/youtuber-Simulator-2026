import { RotateCcw, X } from 'lucide-react';

interface ResetModalProps {
  onCancel: () => void;
  onConfirm: () => void;
}

export function ResetModal({ onCancel, onConfirm }: ResetModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-2xl border border-[#2B3040] bg-[#14161D] p-6 animate-modal-enter">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-500/15 border border-red-500/35 flex items-center justify-center text-red-400 shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h2 id="reset-modal-title" className="font-display text-lg font-bold text-white">
                Karriere neu starten?
              </h2>
              <p className="text-xs text-neutral-400 mt-0.5">
                Dein aktueller Kanal-Fortschritt wird auf 0 Abos zurückgesetzt.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Abbrechen"
            className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-4 text-sm text-neutral-300 leading-relaxed">
          Alle Abonnenten, Videos, gekauften Setup-Upgrades und Play Buttons werden gelöscht, sodass du komplett von vorn bei Tag 1 starten kannst.
        </p>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-xl bg-[#1F2330] hover:bg-[#2A2F40] text-xs font-semibold text-neutral-200 transition-colors cursor-pointer"
          >
            Abbrechen
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 rounded-xl bg-[#FF0033] hover:bg-[#E0002D] text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            Ja, neu starten
          </button>
        </div>
      </div>
    </div>
  );
}
