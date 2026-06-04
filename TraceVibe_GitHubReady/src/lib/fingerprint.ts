export type Signal = { label: string; value: string; weight: number; explanation: string };
export type TraceReport = { score: number; verdict: 'Low Exposure' | 'Moderate Exposure' | 'High Exposure'; signals: Signal[]; generatedAt: string };

export function stableHash(input: string): string {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

export function getCanvasHash(): string {
  const canvas = document.createElement('canvas');
  canvas.width = 280; canvas.height = 80;
  const ctx = canvas.getContext('2d');
  if (!ctx) return 'unavailable';
  ctx.textBaseline = 'top';
  ctx.font = '18px Arial';
  ctx.fillStyle = '#d7b46a';
  ctx.fillRect(0, 0, 280, 80);
  ctx.fillStyle = '#07070a';
  ctx.fillText('TraceVibe fingerprint surface', 12, 18);
  ctx.strokeStyle = '#ffffff';
  ctx.arc(220, 40, 22, 0, Math.PI * 2); ctx.stroke();
  return stableHash(canvas.toDataURL());
}

export function getWebGLRenderer(): string {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
  if (!gl) return 'unavailable';
  const debugInfo = (gl as WebGLRenderingContext).getExtension('WEBGL_debug_renderer_info');
  if (!debugInfo) return 'masked or unavailable';
  const renderer = (gl as WebGLRenderingContext).getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
  return String(renderer);
}

export function collectSignals(): TraceReport {
  const nav = window.navigator;
  const signals: Signal[] = [];
  const languages = nav.languages?.join(', ') || nav.language || 'unknown';
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'unknown';
  const canvasHash = getCanvasHash();
  const renderer = getWebGLRenderer();
  const platform = nav.platform || 'unknown';
  const cores = String(nav.hardwareConcurrency || 'unknown');
  const memory = String((nav as Navigator & { deviceMemory?: number }).deviceMemory || 'unknown');

  signals.push({ label: 'Canvas hash', value: canvasHash, weight: canvasHash === 'unavailable' ? 4 : 14, explanation: 'Canvas rendering differences can help sites recognize the same browser across visits.' });
  signals.push({ label: 'GPU renderer', value: renderer, weight: renderer.includes('unavailable') || renderer.includes('masked') ? 5 : 16, explanation: 'WebGL can expose hardware details that narrow down your device profile.' });
  signals.push({ label: 'Timezone', value: timezone, weight: timezone === 'unknown' ? 2 : 9, explanation: 'Timezone can reveal regional context and combine with language/device hints.' });
  signals.push({ label: 'Languages', value: languages, weight: languages === 'unknown' ? 2 : 8, explanation: 'Language order can become a stable identity signal.' });
  signals.push({ label: 'Platform', value: platform, weight: platform === 'unknown' ? 2 : 8, explanation: 'Platform values can help fingerprint the operating environment.' });
  signals.push({ label: 'CPU cores', value: cores, weight: cores === 'unknown' ? 2 : 7, explanation: 'Hardware concurrency can reduce anonymity when combined with other signals.' });
  signals.push({ label: 'Device memory', value: memory, weight: memory === 'unknown' ? 2 : 6, explanation: 'Approximate memory can be another entropy source.' });

  const raw = signals.reduce((sum, s) => sum + s.weight, 0);
  const score = Math.min(100, Math.round(raw * 1.22));
  const verdict = score >= 70 ? 'High Exposure' : score >= 40 ? 'Moderate Exposure' : 'Low Exposure';
  return { score, verdict, signals, generatedAt: new Date().toISOString() };
}
