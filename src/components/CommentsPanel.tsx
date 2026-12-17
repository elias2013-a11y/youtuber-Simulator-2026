import { useState } from 'react';
import { Heart, MessageSquare, MessageSquareReply, ThumbsUp } from 'lucide-react';
import { CommentArchetype, ViewerComment } from '../types/game';
import { formatNumberDE } from '../utils/format';

interface CommentsPanelProps {
  comments: ViewerComment[];
  channelName: string;
  onReactComment: (commentId: string, action: 'heart' | 'roast') => void;
  compact?: boolean;
  onViewAll?: () => void;
}

const ARCHETYPE_LABEL: Record<CommentArchetype, { label: string; color: string }> = {
  fan: { label: 'Treuer Fan', color: 'text-emerald-400' },
  witzig: { label: 'Zuschauer', color: 'text-cyan-400' },
  troll: { label: 'Troll', color: 'text-amber-400' },
};

export function CommentsPanel({
  comments,
  channelName,
  onReactComment,
  compact = false,
  onViewAll,
}: CommentsPanelProps) {
  const [filter, setFilter] = useState<'all' | 'pending' | CommentArchetype>('all');

  const visibleComments = compact
    ? comments.slice(0, 3)
    : comments.filter((c) => {
        if (filter === 'all') return true;
        if (filter === 'pending') return c.actionTaken === 'none';
        return c.archetype === filter;
      });

  const pendingCount = comments.filter((c) => c.actionTaken === 'none').length;

  return (
    <div className="rounded-2xl border border-[#262936] bg-[#14161D] overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-[#262936] flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold text-white">
            {compact ? 'Neueste Zuschauer-Kommentare' : 'Kommentar-Sektion'}
          </h2>
          <p className="text-xs text-neutral-400 mt-0.5">
            {pendingCount > 0
              ? `${pendingCount} unbeantwortete Kommentare – Herz geben oder schlagfertig kontern steigert deine Community-Stimmung.`
              : 'Alle Kommentare beantwortet – deine Community fühlt sich gesehen.'}
          </p>
        </div>

        {compact && onViewAll && comments.length > 3 ? (
          <button
            type="button"
            onClick={onViewAll}
            className="text-xs font-medium text-[#00E5FF] hover:text-cyan-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Alle {comments.length} ansehen
          </button>
        ) : null}

        {!compact && (
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0D0E12] border border-[#262936]">
            {(
              [
                { id: 'all', label: 'Alle' },
                { id: 'pending', label: `Offen (${pendingCount})` },
                { id: 'fan', label: 'Fans' },
                { id: 'troll', label: 'Trolle' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  filter === tab.id
                    ? 'bg-[#222634] text-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Empty State */}
      {visibleComments.length === 0 ? (
        <div className="px-6 py-12 text-center">
          <MessageSquare className="w-8 h-8 text-neutral-600 mx-auto mb-3" />
          <p className="text-sm font-medium text-neutral-200">
            {comments.length === 0
              ? 'Noch keine Zuschauer-Kommentare vorhanden'
              : 'Keine Kommentare in diesem Filter'}
          </p>
          <p className="text-xs text-neutral-400 mt-1 max-w-sm mx-auto">
            {comments.length === 0
              ? 'Lade dein erstes Video im Studio hoch, damit Fans und Trolle direkt loslegen können.'
              : 'Wechsle den Filter oder lade ein neues Video hoch, um frische Kommentare zu erhalten.'}
          </p>
        </div>
      ) : (
        <div className="divide-y divide-[#232633]">
          {visibleComments.map((comment) => {
            const typeMeta = ARCHETYPE_LABEL[comment.archetype];
            const isHandled = comment.actionTaken !== 'none';

            return (
              <article
                key={comment.id}
                className="px-5 py-4 hover:bg-[#191C25]/70 transition-colors"
              >
                <div className="flex items-start gap-3.5">
                  {/* Viewer Avatar */}
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 mt-0.5"
                    style={{ backgroundColor: comment.avatarBg }}
                    aria-hidden="true"
                  >
                    {comment.initials}
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    {/* Metadata line — clean unboxed text with middot separators */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                      <span className="font-semibold text-white">@{comment.author}</span>
                      <span aria-hidden="true" className="text-neutral-600">·</span>
                      <span className={`font-medium ${typeMeta.color}`}>{typeMeta.label}</span>
                      <span aria-hidden="true" className="text-neutral-600">·</span>
                      <span className="text-neutral-500">{comment.timeAgo}</span>
                      {!compact && (
                        <>
                          <span aria-hidden="true" className="text-neutral-600">·</span>
                          <span className="text-neutral-500 truncate max-w-[260px]">
                            Video: {comment.videoTitle}
                          </span>
                        </>
                      )}
                    </div>

                    <p className="mt-1.5 text-sm text-neutral-200 leading-relaxed">
                      {comment.text}
                    </p>

                    {/* Action Bar */}
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs text-neutral-400 font-mono-num">
                        <ThumbsUp className="w-3.5 h-3.5" />
                        {formatNumberDE(comment.likes)}
                      </span>

                      {!isHandled ? (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onReactComment(comment.id, 'heart')}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#22161B] hover:bg-[#FF0033] text-xs font-medium text-[#FF6B88] hover:text-white border border-[#FF0033]/30 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                          >
                            <Heart className="w-3.5 h-3.5" />
                            Herz geben
                          </button>
                          <button
                            type="button"
                            onClick={() => onReactComment(comment.id, 'roast')}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#142029] hover:bg-[#00E5FF] text-xs font-medium text-[#00E5FF] hover:text-[#0D0E12] border border-[#00E5FF]/30 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                          >
                            <MessageSquareReply className="w-3.5 h-3.5" />
                            Kontern
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs font-medium text-emerald-400">
                          {comment.actionTaken === 'heart' ? 'Mit Herz markiert' : 'Schlagfertig gekontert'}
                          {comment.moodImpact ? ` · +${comment.moodImpact} % Stimmung` : ''}
                          {comment.bonusSubs ? ` · +${formatNumberDE(comment.bonusSubs)} Abos` : ''}
                        </span>
                      )}
                    </div>

                    {/* Creator Reply & Viewer Follow-up */}
                    {isHandled && (
                      <div className="mt-3 pl-4 border-l border-[#2B3040] space-y-2">
                        {comment.creatorReply && (
                          <div className="text-xs leading-relaxed">
                            <span className="font-semibold text-[#FF4D6D]">
                              {channelName || 'Dein Kanal'}
                            </span>
                            <span className="text-neutral-500"> · Kanal-Antwort: </span>
                            <span className="text-neutral-200">{comment.creatorReply}</span>
                          </div>
                        )}
                        {comment.viewerFollowUp && (
                          <div className="text-xs leading-relaxed text-neutral-300">
                            <span className="font-semibold text-white">@{comment.author}: </span>
                            {comment.viewerFollowUp}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
