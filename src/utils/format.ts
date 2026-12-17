export function formatNumberDE(value: number): string {
  return Math.round(value).toLocaleString('de-DE');
}

export function formatCompactDE(value: number): string {
  const n = Math.round(value);
  if (n >= 1_000_000) {
    return `${(n / 1_000_000).toLocaleString('de-DE', {
      minimumFractionDigits: n >= 10_000_000 ? 1 : 2,
      maximumFractionDigits: n >= 10_000_000 ? 1 : 2,
    })} Mio.`;
  }
  if (n >= 100_000) {
    return `${Math.round(n / 1_000).toLocaleString('de-DE')} Tsd.`;
  }
  return n.toLocaleString('de-DE');
}

export function formatEuro(value: number): string {
  return value.toLocaleString('de-DE', {
    minimumFractionDigits: value >= 1000 ? 0 : 2,
    maximumFractionDigits: value >= 1000 ? 0 : 2,
  }) + ' €';
}

export function toChannelHandle(channelName: string): string {
  const cleaned = channelName
    .trim()
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9_]/g, '');
  return `@${cleaned || 'meinkanal2026'}`;
}

export function getMoodDescriptor(mood: number): {
  label: string;
  colorClass: string;
  barColor: string;
} {
  if (mood >= 80) {
    return { label: 'Begeistert', colorClass: 'text-emerald-400', barColor: '#22C55E' };
  }
  if (mood >= 55) {
    return { label: 'Zufrieden', colorClass: 'text-cyan-400', barColor: '#00E5FF' };
  }
  if (mood >= 30) {
    return { label: 'Kritisch', colorClass: 'text-amber-400', barColor: '#F59E0B' };
  }
  return { label: 'Genervt', colorClass: 'text-red-400', barColor: '#EF4444' };
}

export function getEnergyDescriptor(energy: number): {
  label: string;
  colorClass: string;
  barColor: string;
} {
  if (energy >= 60) {
    return { label: 'Topfit', colorClass: 'text-cyan-400', barColor: '#00E5FF' };
  }
  if (energy >= 25) {
    return { label: 'Mittel', colorClass: 'text-amber-400', barColor: '#F59E0B' };
  }
  return { label: 'Erschöpft', colorClass: 'text-red-400', barColor: '#FF0033' };
}
