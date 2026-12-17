import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BatteryLow,
  Flame,
  Moon,
  Play,
  Sparkles,
  ThumbsUp,
  TrendingUp,
  Upload,
  Users,
  Wallet,
  Zap,
} from 'lucide-react';
import { VIDEO_STYLES, VIDEO_TOPICS } from '../data/gameData';
import {
  ActiveUploadTicker,
  PublishedVideo,
  VideoStyle,
  VideoStyleId,
  VideoTopic,
  ViewerComment,
} from '../types/game';
import { formatCompactDE, formatEuro, formatNumberDE } from '../utils/format';
import { getVideoEnergyCost } from '../utils/simulation';
import { CommentsPanel } from './CommentsPanel';

interface VideoStudioPanelProps {
  channelName: string;
  energy: number;
  ownedUpgrades: string[];
  trendingTopicId: string;
  activeTicker: ActiveUploadTicker | null;
  videos: PublishedVideo[];
  comments: ViewerComment[];
  viewsMultiplier: number;
  onStartUpload: (topic: VideoTopic, style: VideoStyle, customTitle: string) => void;
  onReactComment: (commentId: string, action: 'heart' | 'roast') => void;
  onSleep: () => void;
  onOpenCommentsTab: () => void;
}

function LiveChart({ points, tone }: { points: number[]; tone: 'normal' | 'epic' | 'negative' }) {
  const width = 460;
  const height = 112;
  const maxVal = Math.max(10, ...points);
  const coords = points.map((val, idx) => {
    const x = points.length <= 1 ? width : (idx / (points.length - 1)) * width;
    const y = height - 8 - (val / maxVal) * (height - 20);
    return { x, y };
  });

  const linePath = coords
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');
  const areaPath =
    coords.length > 0
      ? `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${height} L 0 ${height} Z`
      : '';

  const strokeColor =
    tone === 'epic' ? '#00E5FF' : tone === 'negative' ? '#EF4444' : '#FF0033';

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-28 overflow-visible"
      aria-label="Live Aufruf-Verlauf"
    >
      <defs>
        <linearGradient id="liveTickerGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={strokeColor} stopOpacity="0.34" />
          <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
        </linearGradient>
      </defs>
      {/* Subtle horizontal gridlines */}
      <line x1="0" y1={height * 0.25} x2={width} y2={height * 0.25} stroke="#262A38" strokeDasharray="3 4" />
      <line x1="0" y1={height * 0.6} x2={width} y2={height * 0.6} stroke="#262A38" strokeDasharray="3 4" />
      {areaPath && <path d={areaPath} fill="url(#liveTickerGrad)" />}
      {linePath && (
        <path
          d={linePath}
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {coords.length > 0 && (
        <circle
          cx={coords[coords.length - 1].x}
          cy={coords[coords.length - 1].y}
          r="4.5"
          fill={strokeColor}
        />
      )}
    </svg>
  );
}

export function VideoStudioPanel({
  channelName,
  energy,
  ownedUpgrades,
  trendingTopicId,
  activeTicker,
  videos,
  comments,
  viewsMultiplier,
  onStartUpload,
  onReactComment,
  onSleep,
  onOpenCommentsTab,
}: VideoStudioPanelProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<string>(VIDEO_TOPICS[0].id);
  const [selectedStyleId, setSelectedStyleId] = useState<VideoStyleId>('uebertrieben');
  const [customTitle, setCustomTitle] = useState<string>(
    VIDEO_TOPICS[0].sampleTitles.uebertrieben
  );
  const [hasEditedTitle, setHasEditedTitle] = useState(false);

  const selectedTopic =
    VIDEO_TOPICS.find((t) => t.id === selectedTopicId) || VIDEO_TOPICS[0];
  const selectedStyle =
    VIDEO_STYLES.find((s) => s.id === selectedStyleId) || VIDEO_STYLES[0];

  useEffect(() => {
    if (!hasEditedTitle) {
      setCustomTitle(selectedTopic.sampleTitles[selectedStyleId]);
    }
  }, [selectedTopic, selectedStyleId, hasEditedTitle]);

  const energyCost = getVideoEnergyCost(selectedTopic, selectedStyle, ownedUpgrades);
  const hasEnoughEnergy = energy >= energyCost;
  const isUploading = activeTicker !== null;
  const latestVideo = videos[0] || null;
  const latestVideoComments = latestVideo
    ? comments.filter((c) => c.videoId === latestVideo.id)
    : [];

  const handleSelectTopic = (topicId: string) => {
    setSelectedTopicId(topicId);
    setHasEditedTitle(false);
  };

  const handleSelectStyle = (styleId: VideoStyleId) => {
    setSelectedStyleId(styleId);
    setHasEditedTitle(false);
  };

  const handleUploadClick = () => {
    if (!hasEnoughEnergy || isUploading) return;
    const finalTitle = customTitle.trim() || selectedTopic.sampleTitles[selectedStyleId];
    onStartUpload(selectedTopic, selectedStyle, finalTitle);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* LEFT COLUMN (7 cols): Video Producer Studio */}
      <div className="xl:col-span-7 space-y-6">
        <section className="rounded-2xl border border-[#262936] bg-[#14161D] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#242734]">
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                Neues Video produzieren
              </h2>
              <p className="text-xs text-neutral-400 mt-0.5">
                Wähle ein Thema, bestimme deinen Stil und starte den Upload · Setup-Faktor{' '}
                <span className="font-mono-num text-[#00E5FF]">x{viewsMultiplier.toLocaleString('de-DE')}</span>
              </p>
            </div>
            <div className="text-xs text-neutral-400 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Kosten:</span>
              <span className="font-mono-num font-semibold text-white">{energyCost} % Energie</span>
            </div>
          </div>

          {/* Step 1: Topic Selection */}
          <div className="mt-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-neutral-200">
                1. Video-Thema wählen
              </h3>
              <span className="text-xs text-neutral-400">
                Trend-Thema bringt +40 % Aufrufe
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {VIDEO_TOPICS.map((topic) => {
                const isSelected = topic.id === selectedTopicId;
                const isTrending = topic.id === trendingTopicId;
                const topicCost = getVideoEnergyCost(topic, selectedStyle, ownedUpgrades);

                return (
                  <button
                    key={topic.id}
                    type="button"
                    disabled={isUploading}
                    onClick={() => handleSelectTopic(topic.id)}
                    className={`group text-left rounded-xl p-3.5 border transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                      isSelected
                        ? 'bg-[#1D202C] border-[#FF0033] shadow-[0_0_0_1px_rgba(255,0,51,0.35)]'
                        : 'bg-[#101218] border-[#242734] hover:border-[#3A4054] hover:bg-[#171A23]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-semibold text-sm text-white leading-snug">
                        {topic.name}
                      </span>
                      {isTrending && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#00E5FF] shrink-0 whitespace-nowrap">
                          <Flame className="w-3.5 h-3.5" />
                          Trend +40 %
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                      {topic.description}
                    </p>
                    <div className="mt-2.5 flex items-center gap-2 text-[11px] text-neutral-400">
                      <span>{topic.category}</span>
                      <span aria-hidden="true" className="text-neutral-600">·</span>
                      <span className="font-mono-num">-{topicCost} % Energie</span>
                      <span aria-hidden="true" className="text-neutral-600">·</span>
                      <span>
                        {topic.viralPotential >= 1.45
                          ? 'Sehr hohe Viral-Chance'
                          : topic.viralPotential >= 1.25
                            ? 'Hohe Viral-Chance'
                            : 'Solide Reichweite'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Style Selection */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-neutral-200 mb-3">
              2. Video-Stil festlegen
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {VIDEO_STYLES.map((style) => {
                const isSelected = style.id === selectedStyleId;
                return (
                  <button
                    key={style.id}
                    type="button"
                    disabled={isUploading}
                    onClick={() => handleSelectStyle(style.id)}
                    className={`text-left rounded-xl p-3.5 border transition-all cursor-pointer disabled:opacity-60 ${
                      isSelected
                        ? 'bg-[#1D202C] border-[#00E5FF] shadow-[0_0_0_1px_rgba(0,229,255,0.28)]'
                        : 'bg-[#101218] border-[#242734] hover:border-[#3A4054]'
                    }`}
                  >
                    <div className="text-sm font-semibold text-white">{style.name}</div>
                    <p className="mt-1 text-xs text-neutral-400 leading-relaxed">
                      {style.shortDesc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Live Thumbnail Preview + Editable Video Title + Upload CTA */}
          <div className="mt-6 pt-5 border-t border-[#242734]">
            <div className="flex flex-col sm:flex-row gap-4 items-stretch">
              {/* Custom Styled 16:9 YouTube Thumbnail Preview */}
              <div
                className="relative w-full sm:w-52 aspect-video rounded-xl overflow-hidden shrink-0 border border-white/10 flex flex-col justify-between p-3"
                style={{
                  background: `linear-gradient(135deg, ${selectedTopic.accentFrom} 0%, ${selectedTopic.accentTo} 100%)`,
                }}
              >
                <div className="flex items-center justify-between text-[10px] font-semibold text-white/90">
                  <span>{selectedTopic.category}</span>
                  <span className="font-mono-num bg-black/75 px-1.5 py-0.5 rounded text-white">
                    {selectedStyleId === 'serioes' ? '14:20' : selectedStyleId === 'uebertrieben' ? '18:45' : '10:01'}
                  </span>
                </div>
                <div className="my-auto">
                  <p className="font-display font-extrabold text-sm leading-tight text-white drop-shadow-md line-clamp-2">
                    {selectedStyleId === 'clickbait'
                      ? 'NICHT ZU FASSEN!! 😱'
                      : selectedStyleId === 'uebertrieben'
                        ? 'ES IST ESKALIERT!!'
                        : selectedTopic.name}
                  </p>
                </div>
                <div className="flex items-center justify-between text-[10px] text-white/80">
                  <span className="truncate max-w-[120px]">{channelName || 'Dein Kanal'}</span>
                  <Play className="w-3.5 h-3.5 fill-white text-white shrink-0" />
                </div>
              </div>

              {/* Editable Title & Upload Button */}
              <div className="flex-1 flex flex-col justify-between gap-3 min-w-0">
                <div>
                  <label
                    htmlFor="video-title-input"
                    className="block text-xs font-medium text-neutral-400 mb-1.5"
                  >
                    Videotitel (bearbeitbar)
                  </label>
                  <input
                    id="video-title-input"
                    type="text"
                    maxLength={85}
                    disabled={isUploading}
                    value={customTitle}
                    onChange={(e) => {
                      setCustomTitle(e.target.value);
                      setHasEditedTitle(true);
                    }}
                    className="w-full rounded-xl bg-[#0D0E12] border border-[#2B3040] focus:border-[#FF0033] px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 outline-none transition-colors"
                  />
                </div>

                {hasEnoughEnergy ? (
                  <button
                    type="button"
                    disabled={isUploading}
                    onClick={handleUploadClick}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#FF0033] hover:bg-[#E0002D] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed text-sm font-semibold text-white transition-all cursor-pointer shadow-[0_6px_24px_-6px_rgba(255,0,51,0.55)] whitespace-nowrap"
                  >
                    <Upload className="w-4 h-4" />
                    <span>
                      {isUploading
                        ? 'Video wird veröffentlicht...'
                        : `Video hochladen (-${energyCost} % Energie)`}
                    </span>
                  </button>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-[#221519] border border-[#FF0033]/35 px-4 py-3">
                    <div className="flex items-center gap-2.5 text-xs text-red-200">
                      <BatteryLow className="w-4 h-4 text-[#FF0033] shrink-0" />
                      <span>
                        Zu wenig Energie ({Math.round(energy)} % von {energyCost} % benötigt). Schlaf eine Runde!
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={onSleep}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#00E5FF] hover:bg-cyan-300 text-xs font-semibold text-[#0D0E12] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Moon className="w-3.5 h-3.5" />
                      Schlafen & tanken
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Recent Channel Video History Table */}
        <section className="rounded-2xl border border-[#262936] bg-[#14161D] overflow-hidden">
          <div className="px-5 py-4 border-b border-[#262936] flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-white">
              Deine veröffentlichten Videos
            </h2>
            <span className="text-xs text-neutral-400 font-mono-num">
              {videos.length} {videos.length === 1 ? 'Video' : 'Videos'}
            </span>
          </div>

          {videos.length === 0 ? (
            <div className="px-6 py-10 text-center">
              <Play className="w-8 h-8 text-neutral-600 mx-auto mb-2.5" />
              <p className="text-sm font-medium text-neutral-200">
                Dein Kanal wartet auf seinen ersten Upload
              </p>
              <p className="text-xs text-neutral-400 mt-1">
                Wähle oben ein Thema und klicke auf „Video hochladen“, um deine ersten Aufrufe und Abos zu sammeln.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#242734] text-[11px] font-medium text-neutral-400">
                    <th className="py-2.5 px-5">Video</th>
                    <th className="py-2.5 px-3 text-right">Aufrufe</th>
                    <th className="py-2.5 px-3 text-right">Neue Abos</th>
                    <th className="py-2.5 px-5 text-right">Einnahmen</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#202330] text-sm">
                  {videos.slice(0, 6).map((v) => (
                    <tr key={v.id} className="hover:bg-[#191C25] transition-colors">
                      <td className="py-3 px-5">
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className="w-14 h-8 rounded-md shrink-0 flex items-center justify-center"
                            style={{
                              background: `linear-gradient(135deg, ${v.accentFrom}, ${v.accentTo})`,
                            }}
                          >
                            <Play className="w-3 h-3 fill-white text-white" />
                          </div>
                          <div className="min-w-0">
                            <div className="font-medium text-white truncate max-w-[240px] sm:max-w-[300px]">
                              {v.title}
                            </div>
                            <div className="text-[11px] text-neutral-400 flex items-center gap-1.5 truncate">
                              <span>Tag {v.day}</span>
                              <span aria-hidden="true">·</span>
                              <span>{v.styleName}</span>
                              {v.event && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span
                                    className={
                                      v.event.tone === 'negative'
                                        ? 'text-red-400'
                                        : v.event.tone === 'epic'
                                          ? 'text-[#00E5FF]'
                                          : 'text-emerald-400'
                                    }
                                  >
                                    {v.event.id === 'copyright-strike'
                                      ? 'Copyright-Strike'
                                      : v.event.id === 'big-youtuber-react'
                                        ? 'Viral-Boost x5'
                                        : 'Ereignis'}
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-right font-mono-num text-neutral-200 whitespace-nowrap">
                        {formatCompactDE(v.views)}
                      </td>
                      <td className="py-3 px-3 text-right font-mono-num text-cyan-400 whitespace-nowrap">
                        +{formatNumberDE(v.newSubs)}
                      </td>
                      <td
                        className={`py-3 px-5 text-right font-mono-num whitespace-nowrap ${
                          v.revenue === 0 ? 'text-red-400' : 'text-emerald-400'
                        }`}
                      >
                        {v.revenue === 0 ? '0,00 € (Gesperrt)' : formatEuro(v.revenue)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      {/* RIGHT COLUMN (5 cols): Live Upload Ticker + Fresh Comments */}
      <div className="xl:col-span-5 space-y-6">
        {/* Live Ticker / Latest Video Analytics Card */}
        <section className="rounded-2xl border border-[#262936] bg-[#14161D] p-5 sm:p-6">
          {activeTicker ? (
            <div className="animate-ticker-pop">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#FF0033]" />
                  <h2 className="font-display text-lg font-bold text-white">
                    Live-Upload-Ticker
                  </h2>
                </div>
                <span className="font-mono-num text-xs font-semibold text-[#00E5FF]">
                  {Math.round(activeTicker.progress)} %
                </span>
              </div>

              <p className="mt-1 text-xs text-neutral-300 truncate">{activeTicker.title}</p>

              {/* Progress Bar */}
              <div className="mt-3 h-1.5 w-full rounded-full bg-[#242836] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#FF0033] to-[#00E5FF] transition-all duration-150"
                  style={{ width: `${activeTicker.progress}%` }}
                />
              </div>

              {/* Live SVG Growth Curve */}
              <div className="mt-4 rounded-xl bg-[#0D0E12] border border-[#222532] p-3">
                <LiveChart
                  points={activeTicker.chartPoints}
                  tone={
                    activeTicker.eventRevealed && activeTicker.event
                      ? activeTicker.event.tone === 'negative'
                        ? 'negative'
                        : activeTicker.event.tone === 'epic'
                          ? 'epic'
                          : 'normal'
                      : 'normal'
                  }
                />
              </div>

              {/* Random Event Reveal Banner */}
              {activeTicker.eventRevealed && activeTicker.event && (
                <div
                  className={`mt-4 rounded-xl p-3.5 border animate-ticker-pop ${
                    activeTicker.event.tone === 'negative'
                      ? 'bg-[#261216] border-red-500/45 text-red-100'
                      : activeTicker.event.tone === 'epic'
                        ? 'bg-[#0E222B] border-[#00E5FF]/55 text-cyan-50'
                        : 'bg-[#10241A] border-emerald-500/45 text-emerald-50'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {activeTicker.event.tone === 'negative' ? (
                      <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    ) : (
                      <Sparkles
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          activeTicker.event.tone === 'epic' ? 'text-[#00E5FF]' : 'text-emerald-400'
                        }`}
                      />
                    )}
                    <div>
                      <div className="text-sm font-bold leading-snug">
                        {activeTicker.event.title}
                      </div>
                      <p className="text-xs opacity-85 mt-0.5 leading-relaxed">
                        {activeTicker.event.description}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Live Ticking Counters */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#0D0E12] border border-[#232634] px-3.5 py-2.5">
                  <div className="text-[11px] text-neutral-400">Aufrufe live</div>
                  <div className="mt-0.5 font-mono-num text-lg font-bold text-white">
                    {formatNumberDE(activeTicker.currentViews)}
                  </div>
                </div>
                <div className="rounded-xl bg-[#0D0E12] border border-[#232634] px-3.5 py-2.5">
                  <div className="text-[11px] text-neutral-400">Likes</div>
                  <div className="mt-0.5 font-mono-num text-lg font-bold text-[#FF4D6D]">
                    {formatNumberDE(activeTicker.currentLikes)}
                  </div>
                </div>
                <div className="rounded-xl bg-[#0D0E12] border border-[#232634] px-3.5 py-2.5">
                  <div className="text-[11px] text-neutral-400">Neue Abos</div>
                  <div className="mt-0.5 font-mono-num text-lg font-bold text-[#00E5FF]">
                    +{formatNumberDE(activeTicker.currentSubs)}
                  </div>
                </div>
                <div className="rounded-xl bg-[#0D0E12] border border-[#232634] px-3.5 py-2.5">
                  <div className="text-[11px] text-neutral-400">Einnahmen</div>
                  <div
                    className={`mt-0.5 font-mono-num text-lg font-bold ${
                      activeTicker.eventRevealed && activeTicker.event?.revenueMultiplier === 0
                        ? 'text-red-400'
                        : 'text-emerald-400'
                    }`}
                  >
                    {activeTicker.eventRevealed && activeTicker.event?.revenueMultiplier === 0
                      ? 'Gesperrt'
                      : formatEuro(activeTicker.currentRevenue)}
                  </div>
                </div>
              </div>
            </div>
          ) : latestVideo ? (
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-white">
                  Letztes Video – Analyse
                </h2>
                <span className="text-xs text-neutral-400">Tag {latestVideo.day}</span>
              </div>
              <p className="mt-1 text-sm font-medium text-neutral-200 line-clamp-2">
                {latestVideo.title}
              </p>

              {latestVideo.event && (
                <div
                  className={`mt-3 rounded-xl p-3 border text-xs ${
                    latestVideo.event.tone === 'negative'
                      ? 'bg-[#261216] border-red-500/40 text-red-100'
                      : latestVideo.event.tone === 'epic'
                        ? 'bg-[#0E222B] border-[#00E5FF]/45 text-cyan-50'
                        : 'bg-[#10241A] border-emerald-500/40 text-emerald-100'
                  }`}
                >
                  <div className="font-semibold">{latestVideo.event.title}</div>
                  <p className="mt-0.5 opacity-85">{latestVideo.event.description}</p>
                </div>
              )}

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#0D0E12] border border-[#232634] px-3.5 py-2.5">
                  <div className="text-[11px] text-neutral-400 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 text-[#00E5FF]" /> Aufrufe
                  </div>
                  <div className="mt-0.5 font-mono-num text-lg font-bold text-white">
                    {formatNumberDE(latestVideo.views)}
                  </div>
                </div>
                <div className="rounded-xl bg-[#0D0E12] border border-[#232634] px-3.5 py-2.5">
                  <div className="text-[11px] text-neutral-400 flex items-center gap-1">
                    <ThumbsUp className="w-3 h-3 text-[#FF4D6D]" /> Likes
                  </div>
                  <div className="mt-0.5 font-mono-num text-lg font-bold text-white">
                    {formatNumberDE(latestVideo.likes)}
                  </div>
                </div>
                <div className="rounded-xl bg-[#0D0E12] border border-[#232634] px-3.5 py-2.5">
                  <div className="text-[11px] text-neutral-400 flex items-center gap-1">
                    <Users className="w-3 h-3 text-[#00E5FF]" /> Neue Abos
                  </div>
                  <div className="mt-0.5 font-mono-num text-lg font-bold text-[#00E5FF]">
                    +{formatNumberDE(latestVideo.newSubs)}
                  </div>
                </div>
                <div className="rounded-xl bg-[#0D0E12] border border-[#232634] px-3.5 py-2.5">
                  <div className="text-[11px] text-neutral-400 flex items-center gap-1">
                    <Wallet className="w-3 h-3 text-emerald-400" /> Einnahmen
                  </div>
                  <div
                    className={`mt-0.5 font-mono-num text-lg font-bold ${
                      latestVideo.revenue === 0 ? 'text-red-400' : 'text-emerald-400'
                    }`}
                  >
                    {latestVideo.revenue === 0 ? '0,00 €' : formatEuro(latestVideo.revenue)}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-5 text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#FF0033]/15 border border-[#FF0033]/30 flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="w-6 h-6 text-[#FF0033]" />
              </div>
              <h2 className="font-display text-lg font-bold text-white">
                Bereit für deinen ersten Hit?
              </h2>
              <p className="mt-1.5 text-xs text-neutral-400 leading-relaxed max-w-xs mx-auto">
                Sobald du auf „Video hochladen“ klickst, siehst du hier live, wie Aufrufe, Likes, Abos und Zufallsereignisse reinkommen.
              </p>
            </div>
          )}
        </section>

        {/* Immediate 3 Comments after Latest Video */}
        <CommentsPanel
          comments={latestVideoComments.length > 0 ? latestVideoComments : comments.slice(0, 3)}
          channelName={channelName}
          onReactComment={onReactComment}
          compact
          onViewAll={onOpenCommentsTab}
        />
      </div>
    </div>
  );
}
