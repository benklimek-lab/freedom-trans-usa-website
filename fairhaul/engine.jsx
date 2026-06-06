// engine.jsx — FairHaul verdict engine + lane fixtures
// Pure functions over fixture data — mirrors §6 of the technical doc.

// ── math helpers ───────────────────────────────────────────────
function sortedCopy(a) { return [...a].sort((x, y) => x - y); }
function percentile(series, p) {
  const s = sortedCopy(series);
  if (s.length === 1) return s[0];
  const idx = (p / 100) * (s.length - 1);
  const lo = Math.floor(idx), hi = Math.ceil(idx);
  if (lo === hi) return s[lo];
  return s[lo] + (s[hi] - s[lo]) * (idx - lo);
}
function empiricalPercentile(series, value) {
  const below = series.filter(v => v < value).length;
  return Math.round((below / series.length) * 100);
}
function mean(a) { return a.reduce((s, v) => s + v, 0) / a.length; }
function stdev(a) { const m = mean(a); return Math.sqrt(mean(a.map(v => (v - m) ** 2))); }
function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
function money(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
function rpm(n) { return '$' + n.toFixed(2); }

// ── §6.1 rate verdict ──────────────────────────────────────────
function rateVerdict(offerRpm, series) {
  const p25 = percentile(series, 25);
  const p50 = percentile(series, 50);
  const p60 = percentile(series, 60);
  const p75 = percentile(series, 75);
  let verdict = 'FAIR';
  if (offerRpm < p25) verdict = 'LOWBALL';
  else if (offerRpm > p75) verdict = 'STRONG';
  const pct = empiricalPercentile(series, offerRpm);
  return { verdict, pct, p25, p50, p60, p75 };
}

// ── §6.2 confidence ────────────────────────────────────────────
function confidence(series) {
  const n = series.length;
  const cv = stdev(series) / mean(series);
  if (n >= 12 && cv <= 0.08) return 'HIGH';
  if (n >= 6) return 'MEDIUM';
  return 'LOW';
}

// ── §6.4 leverage read ─────────────────────────────────────────
function leverageRead(otriPct, haul) {
  // otriPct = OTRI percentile vs its own history (0–100)
  if (otriPct >= 60 || haul > 8) return 'PUSH';
  if (otriPct <= 35 || haul < -5) return 'TAKE_IT';
  return 'NEUTRAL';
}

// ── §6.5 the counter ───────────────────────────────────────────
function counter(offerRpm, v, lev, dayOverDay) {
  let target = clamp(offerRpm, v.p50, v.p60);
  if (lev === 'PUSH') target = Math.min(v.p60, v.p75);
  if (lev === 'TAKE_IT') target = v.p50;
  if (dayOverDay < 0) target *= 0.985; // falling-lane haircut
  const low = target * 0.97, high = target * 1.02;
  return { target, low, high };
}

// ── lane fixtures (TRAC-style 21-day series + market signals) ──
const LANES = {
  'DAL-ATL': {
    id: 'DAL-ATL', origin: 'Dallas, TX', dest: 'Atlanta, GA',
    originMkt: 'DAL', destMkt: 'ATL', equip: 'Van', miles: 781,
    defaultTotal: 1700, dayOverDay: +0.4,
    otri: 26, otriPct: 71, otriTrend: 'rising', haul: 14,
    series: [2.12, 2.16, 2.29, 2.31, 2.33, 2.35, 2.36, 2.38, 2.40, 2.41,
             2.42, 2.43, 2.44, 2.45, 2.47, 2.48, 2.50, 2.52, 2.53, 2.55, 2.58],
  },
  'CHI-DET': {
    id: 'CHI-DET', origin: 'Chicago, IL', dest: 'Detroit, MI',
    originMkt: 'CHI', destMkt: 'DET', equip: 'Van', miles: 282,
    defaultTotal: 730, dayOverDay: +0.1,
    otri: 18, otriPct: 44, otriTrend: 'flat', haul: 2,
    series: [2.34, 2.41, 2.45, 2.48, 2.50, 2.52, 2.54, 2.55, 2.57, 2.58,
             2.59, 2.60, 2.61, 2.63, 2.64, 2.66, 2.68, 2.70, 2.73, 2.77, 2.82],
  },
  'LAX-PHX': {
    id: 'LAX-PHX', origin: 'Los Angeles, CA', dest: 'Phoenix, AZ',
    originMkt: 'LAX', destMkt: 'PHX', equip: 'Reefer', miles: 373,
    defaultTotal: 1240, dayOverDay: +1.2,
    otri: 31, otriPct: 82, otriTrend: 'rising', haul: 19,
    series: [2.55, 2.62, 2.68, 2.72, 2.75, 2.78, 2.80, 2.82, 2.84, 2.86,
             2.88, 2.90, 2.92, 2.95, 2.98, 3.01, 3.04, 3.08, 3.12, 3.17, 3.24],
  },
};

// ── Heading Home fixture (§3.3 / §6.6) ─────────────────────────
const HOME_OFFER = {
  origin: 'Dallas, TX', dest: 'Memphis, TN', home: 'Nashville, TN',
  equip: 'Van', miles: 452, total: 1040,
  milesCloser: 300, costOfHome: 160, dropMkt: 'MEM',
  onwardOk: true, marketRpm: 2.65,
};

// ── Point the Truck fixture (§3.2 / §6.7) ──────────────────────
// Markets around Dallas, ranked by blend of outbound rate, OTRI, HAUL.
const REPOSITION = {
  from: 'Dallas, TX',
  markets: [
    { mkt: 'Houston, TX',       code: 'HOU', deadhead: 78,  fuel: 60,  rate: 2.61, otri: 28, haul: 22, odds: 'good',  blue: true  },
    { mkt: 'Oklahoma City, OK', code: 'OKC', deadhead: 64,  fuel: 50,  rate: 2.44, otri: 24, haul: 11, odds: 'good',  blue: true  },
    { mkt: 'Fort Worth, TX',    code: 'FTW', deadhead: 34,  fuel: 26,  rate: 2.29, otri: 19, haul: 4,  odds: 'fair',  blue: false },
    { mkt: 'Shreveport, LA',    code: 'SHV', deadhead: 92,  fuel: 71,  rate: 2.18, otri: 14, haul: -6, odds: 'weak',  blue: false },
  ],
};

window.FairHaulEngine = {
  rateVerdict, confidence, leverageRead, counter,
  percentile, empiricalPercentile, money, rpm,
  LANES, HOME_OFFER, REPOSITION,
};
