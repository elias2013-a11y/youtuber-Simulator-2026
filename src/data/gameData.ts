import {
  CommentArchetype,
  MilestoneInfo,
  RandomVideoEvent,
  SetupUpgrade,
  SponsorOffer,
  VideoStyle,
  VideoStyleId,
  VideoTopic,
  ViewerComment,
} from '../types/game';

export const ASSETS = {
  banner: '/src/assets/images/channel_banner_studio_1797455567029.jpg',
  avatar: '/src/assets/images/creator_avatar_main_1797455569093.jpg',
  silverButton: '/src/assets/images/play_button_silver_1797455568220.jpg',
  goldButton: '/src/assets/images/play_button_gold_1797455567915.jpg',
  diamondButton: '/src/assets/images/play_button_diamond_1797455569033.jpg',
};

export const MILESTONES: MilestoneInfo[] = [
  {
    tier: 'silver',
    name: 'Silberner Play Button',
    subsRequired: 1_000,
    subtitle: '1.000 Abonnenten geknackt – dein Kanal hebt ab!',
    imagePath: ASSETS.silverButton,
    accentColor: '#CBD5E1',
    glowColor: 'rgba(203, 213, 225, 0.35)',
    rewardCash: 250,
  },
  {
    tier: 'gold',
    name: 'Goldener Play Button',
    subsRequired: 100_000,
    subtitle: '100.000 Abonnenten – du spielst jetzt in der Oberliga!',
    imagePath: ASSETS.goldButton,
    accentColor: '#F59E0B',
    glowColor: 'rgba(245, 158, 11, 0.4)',
    rewardCash: 10_000,
  },
  {
    tier: 'diamond',
    name: 'Diamant Play Button',
    subsRequired: 1_000_000,
    subtitle: '1.000.000 Abonnenten – absolute YouTube-Legende 2026!',
    imagePath: ASSETS.diamondButton,
    accentColor: '#00E5FF',
    glowColor: 'rgba(0, 229, 255, 0.42)',
    rewardCash: 100_000,
  },
];

export const VIDEO_TOPICS: VideoTopic[] = [
  {
    id: 'ki-webseiten',
    name: 'KI-Webseiten testen',
    category: 'Tech & KI',
    description: 'Verrückte KI-Tools aus dem Netz im Live-Check – hoher Trendfaktor.',
    baseViews: 460,
    energyCost: 22,
    viralPotential: 1.35,
    cpmMultiplier: 1.3,
    accentFrom: '#0EA5E9',
    accentTo: '#1E1B4B',
    sampleTitles: {
      serioes: 'Die 7 besten KI-Webseiten 2026 im ehrlichen Praxistest',
      uebertrieben: 'DIESE KI-WEBSEITE HAT MEIN GANZES LEBEN ÜBERNOMMEN!!',
      clickbait: 'Künstliche Intelligenz verrät mein Passwort?! (NICHT NACHMACHEN!)',
    },
  },
  {
    id: 'baumarkt-24h',
    name: '24h im Baumarkt überleben',
    category: 'Challenge',
    description: 'Verstecken zwischen Bohrmaschinen und Gartenmöbeln – extrem klickstark.',
    baseViews: 640,
    energyCost: 34,
    viralPotential: 1.6,
    cpmMultiplier: 1.15,
    accentFrom: '#F59E0B',
    accentTo: '#451A03',
    sampleTitles: {
      serioes: '24 Stunden im Baumarkt: Wie schlägt man sich zwischen Holz & Werkzeug?',
      uebertrieben: '24H IM BAUMARKT ÜBERLEBEN!! (SECURITY HAT UNS FAST ERWISCHT!)',
      clickbait: 'ICH WURDE IM BAUMARKT EINGESPERRT!! (POLIZEI KAM?!)',
    },
  },
  {
    id: 'cod-challenge',
    name: 'Call of Duty Challenge',
    category: 'Gaming',
    description: 'Nur mit Messer oder ohne Zielhilfe in die Lobby – treue Gaming-Fans.',
    baseViews: 420,
    energyCost: 24,
    viralPotential: 1.15,
    cpmMultiplier: 1.05,
    accentFrom: '#EF4444',
    accentTo: '#1F1218',
    sampleTitles: {
      serioes: 'Call of Duty Solo-Challenge: Gewinnen ohne Visier – Analyse & Tipps',
      uebertrieben: 'ICH ZERLEGE DIE GANZE COD-LOBBY NUR MIT EINER BLENDGRANATE!!',
      clickbait: 'GEHEIMER COD-GLITCH?! 100 KILLS IN 2 MINUTEN (SOFORT GEBANNT?)',
    },
  },
  {
    id: 'clickbait-prank',
    name: 'Clickbait-Prank',
    category: 'Entertainment',
    description: 'Maximale Klick-Neugier, aber die Zuschauer schauen ganz genau hin.',
    baseViews: 580,
    energyCost: 25,
    viralPotential: 1.5,
    cpmMultiplier: 0.95,
    accentFrom: '#FF0033',
    accentTo: '#3B0764',
    sampleTitles: {
      serioes: 'Das Experiment: Wie reagieren Freunde auf harmlose Alltags-Pranks?',
      uebertrieben: 'DER KRASSESTE PRANK ALLER ZEITEN – ER HAT FAST GEHEULT!!',
      clickbait: 'ER HAT MEINEN PC AUS DEM FENSTER GEWORFEN!! (ESKALIERT!)',
    },
  },
  {
    id: 'doener-test',
    name: '1 € vs. 100 € Döner testen',
    category: 'Food',
    description: 'Lohnt sich Blattgold auf dem Fladenbrot oder siegt der Klassiker?',
    baseViews: 520,
    energyCost: 26,
    viralPotential: 1.4,
    cpmMultiplier: 1.15,
    accentFrom: '#F97316',
    accentTo: '#29150B',
    sampleTitles: {
      serioes: '1 € vs. 100 € Luxus-Döner: Der große Geschmacks- und Qualitätsvergleich',
      uebertrieben: '100 € BLATTGOLD-DÖNER GETESTET – MEIN KONTO WEINT!!',
      clickbait: 'WAS IST IN DIESEM 1 € DÖNER DRIN?! (ICH KONNTE NICHT WEITERESSEN)',
    },
  },
  {
    id: 'mystery-box',
    name: 'Teuerste Mystery-Box auspacken',
    category: 'Unboxing',
    description: 'Spannung pur beim Auspacken – Sponsoren lieben dieses Format.',
    baseViews: 540,
    energyCost: 24,
    viralPotential: 1.3,
    cpmMultiplier: 1.35,
    accentFrom: '#10B981',
    accentTo: '#062C22',
    sampleTitles: {
      serioes: '500 € Tech-Mystery-Box im Test: Betrug oder echtes Schnäppchen?',
      uebertrieben: 'ICH HABE 5.000 € FÜR EINE MYSTERY-BOX BEZAHLT – JACKPOT ODER SCAM?!',
      clickbait: 'WAS IN DIESER BOX WAR, IST EIGENTLICH ILLEGAL!!',
    },
  },
  {
    id: 'lost-place',
    name: 'Lost Place bei Nacht erkunden',
    category: 'Abenteuer',
    description: 'Grusel-Atmosphäre im verlassenen Hotel – kostet ordentlich Nerven.',
    baseViews: 610,
    energyCost: 32,
    viralPotential: 1.55,
    cpmMultiplier: 1.0,
    accentFrom: '#6366F1',
    accentTo: '#0F172A',
    sampleTitles: {
      serioes: 'Vergessene Orte: Eine ruhige Nacht-Doku im alten Grand Hotel',
      uebertrieben: 'UM 3 UHR NACHTS IM VERLASSENEN HOTEL – DA WAR JEMAND!!',
      clickbait: 'WIR MUSSTEN SOFORT RENNEN!! (BEWEIS BEI MINUTE 08:14!)',
    },
  },
  {
    id: 'setup-qa',
    name: 'Community Q&A + Setup-Tour',
    category: 'Community',
    description: 'Entspanntes Video mit wenig Energieverbrauch – stärkt deine Fanbase.',
    baseViews: 330,
    energyCost: 15,
    viralPotential: 0.9,
    cpmMultiplier: 1.2,
    accentFrom: '#06B6D4',
    accentTo: '#0C2434',
    sampleTitles: {
      serioes: 'Eure Fragen & meine ehrliche Studio-Tour 2026',
      uebertrieben: 'MEIN NEUES DREAM-SETUP + ICH BEANTWORTE EURE WILDESTEN FRAGEN!!',
      clickbait: 'ICH HÖRE MIT YOUTUBE AUF?! (EHRLICHES STATEMENT + SETUP)',
    },
  },
];

export const VIDEO_STYLES: VideoStyle[] = [
  {
    id: 'serioes',
    name: 'Seriös & informativ',
    shortDesc: 'Treue Abonnenten, +4 Stimmung, kaum Risiko für Strikes.',
    viewsMultiplier: 1.0,
    subsMultiplier: 1.25,
    energyDelta: 0,
    moodDelta: 4,
    viralBonus: 0,
    strikeRisk: 0.04,
  },
  {
    id: 'uebertrieben',
    name: 'Komplett übertrieben',
    shortDesc: '+45 % Aufrufe & mehr Viral-Chance, kostet +5 % Energie.',
    viewsMultiplier: 1.45,
    subsMultiplier: 1.12,
    energyDelta: 5,
    moodDelta: 1,
    viralBonus: 0.08,
    strikeRisk: 0.08,
  },
  {
    id: 'clickbait',
    name: 'Mit Clickbait-Thumbnail',
    shortDesc: '+75 % Klick-Boost, aber -4 Stimmung & mehr Trolle.',
    viewsMultiplier: 1.75,
    subsMultiplier: 0.92,
    energyDelta: 2,
    moodDelta: -4,
    viralBonus: 0.12,
    strikeRisk: 0.14,
  },
];

export const RANDOM_VIDEO_EVENTS: RandomVideoEvent[] = [
  {
    id: 'big-youtuber-react',
    title: 'Ein großer YouTuber reagiert auf dein Video – Viral-Boost x5!',
    description: 'Ein Millionen-Creator hat deinen Clip im Livestream geschaut und seinen Chat rübergeschickt!',
    tone: 'epic',
    viewsMultiplier: 5.0,
    subsMultiplier: 5.0,
    revenueMultiplier: 4.5,
    moodDelta: 10,
  },
  {
    id: 'copyright-strike',
    title: 'Copyright-Strike – Einnahmen gesperrt!',
    description: 'Du hast 4 Sekunden eines Chart-Hits im Hintergrund laufen lassen. Das Label kassiert 100 % der Werbeeinnahmen!',
    tone: 'negative',
    viewsMultiplier: 0.9,
    subsMultiplier: 0.85,
    revenueMultiplier: 0,
    moodDelta: -5,
  },
  {
    id: 'algorithm-frontpage',
    title: 'Algorithmus-Wunder – Startseiten-Boost x3!',
    description: 'Deine Klickrate liegt bei 18 %! YouTube empfiehlt das Video plötzlich im gesamten deutschsprachigen Raum.',
    tone: 'positive',
    viewsMultiplier: 3.0,
    subsMultiplier: 2.8,
    revenueMultiplier: 3.0,
    moodDelta: 6,
  },
  {
    id: 'shorts-clip-viral',
    title: 'Ein Ausschnitt explodiert auf Shorts – Abo-Flut x3,5!',
    description: 'Ein 15-Sekunden-Moment aus deinem Video wird tausendfach geteilt und spült neue Fans auf deinen Kanal.',
    tone: 'positive',
    viewsMultiplier: 2.5,
    subsMultiplier: 3.5,
    revenueMultiplier: 2.1,
    moodDelta: 5,
  },
  {
    id: 'sponsor-friendly',
    title: 'Werbe-Goldgrube – Doppelte Einnahmen (x2 €)!',
    description: 'Perfekte Familienfreundlichkeit und hohe Wiedergabezeit: Werbekunden zahlen heute Premium-RPM.',
    tone: 'positive',
    viewsMultiplier: 1.25,
    subsMultiplier: 1.15,
    revenueMultiplier: 2.2,
    moodDelta: 3,
  },
  {
    id: 'audio-desync',
    title: 'Tonspur leicht asynchron – Zuschauer meckern!',
    description: 'Ab Minute 04:20 hinkt der Ton eine halbe Sekunde hinterher. Die Kommentare lassen kein gutes Haar daran.',
    tone: 'negative',
    viewsMultiplier: 0.72,
    subsMultiplier: 0.65,
    revenueMultiplier: 0.75,
    moodDelta: -6,
  },
  {
    id: 'comment-debate',
    title: 'Hitze in den Kommentaren – Engagement-Boost x2,4!',
    description: 'Zuschauer diskutieren leidenschaftlich über deine Meinung. Der Algorithmus feiert die vielen Kommentare!',
    tone: 'positive',
    viewsMultiplier: 2.4,
    subsMultiplier: 1.9,
    revenueMultiplier: 2.0,
    moodDelta: 2,
  },
];

export const SETUP_UPGRADES: SetupUpgrade[] = [
  {
    id: 'usb-mic',
    name: 'Gebrauchtes USB-Mikrofon',
    category: 'Audio',
    description: 'Endlich kein Hall mehr wie in der Badewanne. Zuschauer bleiben länger dran.',
    price: 50,
    viewsMultiplier: 1.5,
    energyReduction: 2,
    revenueBonus: 0.05,
    iconKey: 'mic',
  },
  {
    id: 'ring-light',
    name: 'LED-Ringlicht & Handy-Stativ',
    category: 'Licht & Bild',
    description: 'Knackige Ausleuchtung statt dunklem Kinderzimmer-Flair.',
    price: 160,
    viewsMultiplier: 1.7,
    energyReduction: 2,
    revenueBonus: 0.08,
    iconKey: 'lamp',
  },
  {
    id: 'edit-suite',
    name: 'Profi-Schnittprogramm',
    category: 'Schnitt',
    description: 'Schnelle Jump-Cuts, Soundeffekte und Memes ohne ständige Abstürze.',
    price: 420,
    viewsMultiplier: 2.1,
    energyReduction: 4,
    revenueBonus: 0.1,
    iconKey: 'scissors',
  },
  {
    id: 'rgb-room',
    name: 'RGB-Gaming-Zimmer',
    category: 'Studio',
    description: 'Akustikschaum, Neon-Leisten und ein Hintergrund, den jeder im Chat feiert.',
    price: 1_150,
    viewsMultiplier: 2.6,
    energyReduction: 3,
    revenueBonus: 0.12,
    iconKey: 'monitor',
  },
  {
    id: 'camera-4k',
    name: '4K-Kamera + Kino-Objektiv',
    category: 'Licht & Bild',
    description: 'Gestochen scharfer Hintergrund-Unschärfe-Look wie bei den ganz Großen.',
    price: 3_200,
    viewsMultiplier: 3.4,
    energyReduction: 3,
    revenueBonus: 0.18,
    iconKey: 'camera',
  },
  {
    id: 'studio-mixer',
    name: 'Broadcast-Mikrofon & Mischpult',
    category: 'Audio',
    description: 'Satter Radio-Klang auf Knopfdruck – nie wieder Nachvertonung nötig.',
    price: 8_500,
    viewsMultiplier: 4.5,
    energyReduction: 4,
    revenueBonus: 0.2,
    iconKey: 'sliders',
  },
  {
    id: 'personal-editor',
    name: 'Eigener Cutter',
    category: 'Team',
    description: 'Schneidet deine Rohdaten über Nacht in virale Meisterwerke. Spart massiv Energie!',
    price: 22_000,
    viewsMultiplier: 6.2,
    energyReduction: 12,
    revenueBonus: 0.25,
    iconKey: 'user-check',
  },
  {
    id: 'thumbnail-team',
    name: 'Thumbnail- & Skript-Team',
    category: 'Team',
    description: 'A/B-getestete Thumbnails und perfekte Hooks verdoppeln deine Klickrate.',
    price: 58_000,
    viewsMultiplier: 9.0,
    energyReduction: 8,
    revenueBonus: 0.3,
    iconKey: 'palette',
  },
  {
    id: 'loft-studio',
    name: 'Eigenes Produktions-Loft',
    category: 'Studio',
    description: '300 m² Studiohalle für riesige Challenges, Sets und Gast-Creator.',
    price: 145_000,
    viewsMultiplier: 14.0,
    energyReduction: 6,
    revenueBonus: 0.4,
    iconKey: 'building',
  },
  {
    id: 'creator-empire',
    name: 'Globales Creator-Imperium',
    category: 'Team',
    description: 'Eigene Synchronsprecher in 8 Sprachen und internationales Management.',
    price: 380_000,
    viewsMultiplier: 24.0,
    energyReduction: 8,
    revenueBonus: 0.55,
    iconKey: 'crown',
  },
];

export const SPONSOR_OFFERS: SponsorOffer[] = [
  {
    id: 'nordshield-vpn',
    brand: 'NordShield VPN',
    productType: 'VPN-Anbieter',
    pitch: '„Erwähne 60 Sekunden lang sicheres Surfen im Café-WLAN – sofortige Überweisung garantiert!“',
    basePayout: 140,
    minSubs: 0,
    annoyanceChance: 0.45,
    moodPenaltyIfAnnoyed: -7,
    moodBonusIfLiked: 1,
    subLossPercentIfBacklash: 0.005,
    riskLabel: 'Mittel',
    accentColor: '#38BDF8',
  },
  {
    id: 'hyperthrone-chair',
    brand: 'HyperThrone Pro',
    productType: 'Gaming-Stuhl',
    pitch: '„Stell unseren ergonomischen Racing-Stuhl sichtbar ins Bild und sitz Probe.“',
    basePayout: 110,
    minSubs: 0,
    annoyanceChance: 0.25,
    moodPenaltyIfAnnoyed: -4,
    moodBonusIfLiked: 2,
    subLossPercentIfBacklash: 0,
    riskLabel: 'Sicher',
    accentColor: '#FF0033',
  },
  {
    id: 'bio-ramen',
    brand: 'UmamiBox Ramen',
    productType: 'Snack-Abo',
    pitch: '„Probier unsere scharfen Nudeln live vor der Kamera – deine Community liebt Rabattcodes!“',
    basePayout: 95,
    minSubs: 0,
    annoyanceChance: 0.15,
    moodPenaltyIfAnnoyed: -3,
    moodBonusIfLiked: 4,
    subLossPercentIfBacklash: 0,
    riskLabel: 'Sicher',
    accentColor: '#22C55E',
  },
  {
    id: 'turboboost-drink',
    brand: 'TurboBoost Zero',
    productType: 'Energy-Drink',
    pitch: '„Einmal kräftig schütteln, in die Kamera grinsen und 15 % Code einblenden.“',
    basePayout: 210,
    minSubs: 200,
    annoyanceChance: 0.5,
    moodPenaltyIfAnnoyed: -9,
    moodBonusIfLiked: 1,
    subLossPercentIfBacklash: 0.008,
    riskLabel: 'Mittel',
    accentColor: '#A855F7',
  },
  {
    id: 'raid-kingdoms',
    brand: 'Clash of Castles RPG',
    productType: 'Mobile-Game',
    pitch: '„Das wohl meistbeworbene Handyspiel Europas! Riesiges Budget, aber Zuschauer verdrehen gern die Augen.“',
    basePayout: 340,
    minSubs: 500,
    annoyanceChance: 0.72,
    moodPenaltyIfAnnoyed: -14,
    moodBonusIfLiked: 0,
    subLossPercentIfBacklash: 0.015,
    riskLabel: 'Riskant',
    accentColor: '#F59E0B',
  },
  {
    id: 'klangmeister-audio',
    brand: 'KlangMeister Studio',
    productType: 'Profi-Kopfhörer',
    pitch: '„Ehrlicher Sound-Check unserer neuen Studio-Kopfhörer. Sehr angesehen in der Szene.“',
    basePayout: 260,
    minSubs: 1_000,
    annoyanceChance: 0.12,
    moodPenaltyIfAnnoyed: -3,
    moodBonusIfLiked: 5,
    subLossPercentIfBacklash: 0,
    riskLabel: 'Sicher',
    accentColor: '#14B8A6',
  },
  {
    id: 'dubious-crypto-watch',
    brand: 'MoonToken Luxus-Uhr',
    productType: 'Krypto-Gadget',
    pitch: '„Gigantische Gage! Frag bloß nicht nach dem Impressum oder warum die Uhr 999 € kostet...“',
    basePayout: 680,
    minSubs: 2_500,
    annoyanceChance: 0.85,
    moodPenaltyIfAnnoyed: -22,
    moodBonusIfLiked: 0,
    subLossPercentIfBacklash: 0.035,
    riskLabel: 'Riskant',
    accentColor: '#EF4444',
  },
];

// Comment Generator Data
const FAN_USERS = [
  { author: 'Lukas_HD2026', bg: '#2563EB' },
  { author: 'MilaSchautImmer', bg: '#DB2777' },
  { author: 'BennyDerEchte', bg: '#059669' },
  { author: 'TanteUschiGaming', bg: '#D97706' },
  { author: 'Jonas_AbTag1', bg: '#7C3AED' },
  { author: 'KaffeeUndYouTube', bg: '#0891B2' },
  { author: 'Lara_StudioFan', bg: '#E11D48' },
  { author: 'Nico_Ehrenmann', bg: '#16A34A' },
];

const FUNNY_USERS = [
  { author: 'DerAlgorithmusSchicktMich', bg: '#4F46E5' },
  { author: 'WlanKabelVerkaeufer', bg: '#0D9488' },
  { author: 'PizzaUm3UhrNachts', bg: '#EA580C' },
  { author: 'SchulaufgabeMorgenEgal', bg: '#9333EA' },
  { author: 'BaumarktSecurityChef', bg: '#CA8A04' },
  { author: 'IchSollteEigentlichLernen', bg: '#0284C7' },
];

const TROLL_USERS = [
  { author: 'xX_Kritiker99_Xx', bg: '#DC2626' },
  { author: 'FrueherWarAllesBesser', bg: '#52525B' },
  { author: 'ClickbaitPolizei_DE', bg: '#B91C1C' },
  { author: 'KeinAboNurHate', bg: '#475569' },
  { author: 'NilsFindetAllesFake', bg: '#991B1B' },
  { author: 'DislikeButtonVermisser', bg: '#3F3F46' },
];

const FAN_TEMPLATES: Record<string, string[]> = {
  default: [
    'Benachrichtigung gesehen, direkt alles stehen und liegen gelassen! Mega Video!',
    'Endlich mal wieder richtig guter Content auf YouTube Deutschland. Abo ist sowas von verdient!',
    'Ich war schon vor dem großen Hype hier – denkt an diesen Kommentar bei 1 Million Abos!',
    'Mein Abendessen ist gerettet, genau rechtzeitig hochgeladen!',
    'Die Schnitt-Qualität wird von Video zu Video krasser, mach bloß weiter so!',
  ],
  'ki-webseiten': [
    'Hab direkt die zweite KI-Webseite für mein Referat ausprobiert, lebensrettend!',
    'Bitte mach unbedingt Teil 2 mit noch verrückteren KI-Tools!',
  ],
  'baumarkt-24h': [
    'Wie du dich hinter den Rasenmähern versteckt hast, ich lag vor Lachen am Boden!',
    'Nächstes Mal bitte 24h im Möbelhaus, ich feier deine Challenges so sehr!',
  ],
  'cod-challenge': [
    'Dieser letzte Kill bei Minute 09:42 war absolut unmenschlich! GG!',
    'Endlich jemand, der wirklich Skill hat und nicht nur rumcampt!',
  ],
  'doener-test': [
    'Jetzt hab ich um 23 Uhr brutalen Hunger auf Döner, danke auch 😂',
    'Der 1-Euro-Döner sah echt wild aus, Respekt für deinen Magen!',
  ],
};

const FUNNY_TEMPLATES: string[] = [
  'Niemand: ... Wirklich niemand: ... Der Algorithmus um 02:17 Uhr: „Schau dir DAS jetzt an!“',
  'Wer schaut das auch, statt für die Prüfung morgen zu lernen? 👇',
  'Mein Lehrer: „Du kannst nicht den ganzen Tag YouTube schauen.“ – Ich:',
  'Erster!! (Okay eigentlich 47., aber im Herzen Erster)',
  'Der Kameramann verdient definitiv eine Gehaltserhöhung nach der Aktion 😂',
  'Ich hab den Titel gelesen und mein Gehirn sagte sofort: KLICKEN!',
  'Plot-Twist: Meine Katze hat das ganze Video gebannt mitgeschaut.',
];

const TROLL_TEMPLATES: Record<VideoStyleId, string[]> = {
  serioes: [
    'Gähn... hätte man auch in 30 Sekunden als TikTok zusammenfassen können.',
    'Ganz nett, aber mein Nachbar macht das mit nem Toaster besser.',
    'Safe alles nur abgelesen! Merkt man doch sofort.',
  ],
  uebertrieben: [
    'Warum schreist du die ganze Zeit so?! Meine Kopfhörer sind fast geplatzt 💀',
    'Zu 100 % gescriptet, niemand reagiert in echt so übertrieben!',
    'Cringe-Level über 9000, aber irgendwie hab ich trotzdem bis zum Ende geschaut...',
  ],
  clickbait: [
    'Aha, klassischer Clickbait! Das aus dem Thumbnail passiert genau 0,3 Sekunden lang 🙄',
    'Clickbait-Polizei hier: Wo ist bitte die Szene aus dem Titel?! Anzeige ist raus!',
    'Nur wegen dem Thumbnail geklickt und komplett enttäuscht. Classic YouTube 2026.',
  ],
};

const EVENT_COMMENT_MAP: Record<string, { text: string; archetype: CommentArchetype }> = {
  'big-youtuber-react': {
    text: 'Komme direkt aus dem Livestream rüber! Die Reaction war legendär, Abo direkt dagelassen 🔥',
    archetype: 'fan',
  },
  'copyright-strike': {
    text: 'Bro, die 4 Sekunden Musik im Hintergrund waren mutig... Rip an deine Werbeeinnahmen 😭',
    archetype: 'witzig',
  },
  'audio-desync': {
    text: 'Dachte kurz mein Handy spinnt, aber der Ton ist ab Minute 4 echt eine halbe Sekunde zu spät lol.',
    archetype: 'troll',
  },
  'algorithm-frontpage': {
    text: 'Gerade auf meiner Startseite gelandet – warum hat dieser Kanal nicht schon viel mehr Abos?!',
    archetype: 'fan',
  },
};

export const CREATOR_ROAST_REPLIES: Record<CommentArchetype, string[]> = {
  troll: [
    'Danke für die kostenlose Watchtime und den Algorithmus-Push durch deinen Kommentar! 😘',
    'Kritik ist notiert – mein Cutter weint schon, aber die Klickzahlen lächeln.',
    '„Bis zum Ende geschaut“ – genau das wollte ich hören, willkommen im Team!',
    'Die Clickbait-Polizei darf gerne ein Abo dalassen, dann verpasst du den nächsten Fall nicht!',
    'Stark analysiert! Nächstes Video widme ich offiziell deinem Toaster.',
  ],
  witzig: [
    'Erwischt! Aber nach dem Video wird brav weitergelernt, deal? 😉',
    'Der Algorithmus weiß halt einfach, was gut für dich ist!',
    'Kameramann hat deinen Kommentar gesehen und fordert jetzt wirklich mehr Geld...',
  ],
  fan: [
    'Ehrenperson! Dein Kommentar wird bei 1 Million Abos persönlich eingerahmt ❤️',
    'Genau wegen solchen Nachrichten macht YouTube so Bock – danke dir!',
    'Teil 2 ist quasi schon in Planung, schnall dich an!',
  ],
};

export const VIEWER_FOLLOWUPS_HEART: Record<CommentArchetype, string[]> = {
  troll: [
    'Wait... du gibst mir ernsthaft ein Herz?! Okay, Respekt für die Selbstironie, ich lass doch ein Abo da 😂',
    'Verdammt, jetzt kann ich nicht mal mehr sauer sein. Guter Move!',
  ],
  witzig: [
    'OHA EIN HERZ VOM CREATOR! Mama, ich bin berühmt!',
    'Das Herz hänge ich mir an den Kühlschrank 🔥',
  ],
  fan: [
    'OMG DANKE FÜR DAS HERZ!! Beste Community auf YouTube! ❤️',
    'Mein Tag ist komplett gerettet, danke!!',
  ],
};

export const VIEWER_FOLLOWUPS_ROAST: Record<CommentArchetype, string[]> = {
  troll: [
    'Okay, der Konter hat gesessen 💀 Community feiert dich gerade komplett!',
    'Hahahaha stark gekontert, andere Zuschauer geben dir gerade 400 Likes dafür!',
  ],
  witzig: [
    'Hahaha abgemacht, aber erst noch ein Video! 😂',
    'Bester Creator-Humor auf der Plattform!',
  ],
  fan: [
    'Freue mich jetzt schon riesig auf das nächste Video! 🔥',
    'Direkt Screenshot gemacht, Ehren-Creator!',
  ],
};

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateCommentsForVideo(
  videoId: string,
  videoTitle: string,
  topicId: string,
  styleId: VideoStyleId,
  event: RandomVideoEvent | null,
  videoViews: number
): ViewerComment[] {
  const comments: ViewerComment[] = [];
  const usedAuthors = new Set<string>();

  const pickUser = (pool: { author: string; bg: string }[]) => {
    const available = pool.filter((u) => !usedAuthors.has(u.author));
    const chosen = pickRandom(available.length > 0 ? available : pool);
    usedAuthors.add(chosen.author);
    return chosen;
  };

  const makeLikes = (baseFactor: number) =>
    Math.max(1, Math.round((Math.random() * 0.015 + 0.002) * videoViews * baseFactor));

  // Comment 1: Event comment if applicable, otherwise loyal fan
  if (event && EVENT_COMMENT_MAP[event.id]) {
    const evC = EVENT_COMMENT_MAP[event.id];
    const pool = evC.archetype === 'fan' ? FAN_USERS : evC.archetype === 'troll' ? TROLL_USERS : FUNNY_USERS;
    const u = pickUser(pool);
    comments.push({
      id: `${videoId}-c1`,
      videoId,
      videoTitle,
      author: u.author,
      avatarBg: u.bg,
      initials: u.author.slice(0, 2).toUpperCase(),
      archetype: evC.archetype,
      text: evC.text,
      likes: makeLikes(1.8),
      timeAgo: 'Gerade eben',
      actionTaken: 'none',
    });
  } else {
    const u = pickUser(FAN_USERS);
    const topicPool = FAN_TEMPLATES[topicId] ? [...FAN_TEMPLATES[topicId], ...FAN_TEMPLATES.default] : FAN_TEMPLATES.default;
    comments.push({
      id: `${videoId}-c1`,
      videoId,
      videoTitle,
      author: u.author,
      avatarBg: u.bg,
      initials: u.author.slice(0, 2).toUpperCase(),
      archetype: 'fan',
      text: pickRandom(topicPool),
      likes: makeLikes(1.4),
      timeAgo: 'Gerade eben',
      actionTaken: 'none',
    });
  }

  // Comment 2: Funny / Meme viewer
  const funnyUser = pickUser(FUNNY_USERS);
  comments.push({
    id: `${videoId}-c2`,
    videoId,
    videoTitle,
    author: funnyUser.author,
    avatarBg: funnyUser.bg,
    initials: funnyUser.author.slice(0, 2).toUpperCase(),
    archetype: 'witzig',
    text: pickRandom(FUNNY_TEMPLATES),
    likes: makeLikes(1.1),
    timeAgo: 'Vor 1 Min.',
    actionTaken: 'none',
  });

  // Comment 3: Classic YouTube Troll (tailored to style)
  const trollUser = pickUser(TROLL_USERS);
  comments.push({
    id: `${videoId}-c3`,
    videoId,
    videoTitle,
    author: trollUser.author,
    avatarBg: trollUser.bg,
    initials: trollUser.author.slice(0, 2).toUpperCase(),
    archetype: 'troll',
    text: pickRandom(TROLL_TEMPLATES[styleId]),
    likes: makeLikes(0.6),
    timeAgo: 'Vor 2 Min.',
    actionTaken: 'none',
  });

  return comments;
}

export function pickDailySponsorIds(subs: number): string[] {
  const eligible = SPONSOR_OFFERS.filter((s) => subs >= s.minSubs);
  // Always prioritize showing VPN & Gaming Chair early on or mix 4 offers
  const shuffled = [...eligible].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(4, shuffled.length)).map((s) => s.id);
}

export function pickRandomTrendingTopicId(previousId?: string): string {
  const candidates = VIDEO_TOPICS.filter((t) => t.id !== previousId);
  return pickRandom(candidates).id;
}
