// components.jsx — FairHaul shared UI primitives
const { useState, useRef, useEffect } = React;

// ── verdict / leverage color map ───────────────────────────────
const VERDICT_META = {
  LOWBALL: { label: 'LOWBALL', color: 'var(--red)',   glow: 'var(--red-glow)',   dot: '🔴' },
  FAIR:    { label: 'FAIR',    color: 'var(--amber)', glow: 'var(--amber-glow)', dot: '🟡' },
  STRONG:  { label: 'STRONG',  color: 'var(--green)', glow: 'var(--green-glow)', dot: '🟢' },
};
const LEVERAGE_META = {
  PUSH:    { label: 'PUSH',    color: 'var(--blue)',    arrow: '↑', verb: 'trucks are scarce — hold out' },
  NEUTRAL: { label: 'NEUTRAL', color: 'var(--txt-dim)', arrow: '→', verb: 'balanced market' },
  TAKE_IT: { label: 'TAKE IT', color: 'var(--amber)',   arrow: '↓', verb: 'soft market — book it' },
};

// ── ticker chip (mono, used for SONAR indices) ─────────────────
function Ticker({ children }) {
  return <span style={{
    fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.04em',
    color: 'var(--txt-dim)', background: 'var(--surface-2)',
    border: '1px solid var(--line)', borderRadius: 5, padding: '2px 6px',
    whiteSpace: 'nowrap',
  }}>{children}</span>;
}

// ── sparkline w/ p25–p75 band + offer line ─────────────────────
function Sparkline({ series, offer, band, accent, w = 322, h = 78 }) {
  const padY = 8;
  const all = [...series, offer];
  const min = Math.min(...all), max = Math.max(...all);
  const span = (max - min) || 1;
  const x = i => (i / (series.length - 1)) * w;
  const y = v => padY + (1 - (v - min) / span) * (h - padY * 2);
  const linePts = series.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  const areaPts = `0,${h} ${linePts} ${w},${h}`;
  const bandTop = y(band.p75), bandBot = y(band.p25);
  const offerY = y(offer);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h} style={{ display: 'block', overflow: 'visible' }}>
      <defs>
        <linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.22" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* market band p25–p75 */}
      <rect x="0" y={bandTop} width={w} height={Math.max(2, bandBot - bandTop)}
            fill="var(--blue)" opacity="0.10" />
      <line x1="0" y1={bandTop} x2={w} y2={bandTop} stroke="var(--blue)" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 3" />
      <line x1="0" y1={bandBot} x2={w} y2={bandBot} stroke="var(--blue)" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 3" />
      {/* series */}
      <polygon points={areaPts} fill="url(#spark-fill)" />
      <polyline points={linePts} fill="none" stroke={accent} strokeWidth="2"
                strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={x(series.length - 1)} cy={y(series[series.length - 1])} r="3.5" fill={accent} />
      {/* offer line */}
      <line x1="0" y1={offerY} x2={w} y2={offerY} stroke="var(--verdict)" strokeWidth="1.5" strokeDasharray="5 3" />
      <circle cx={w} cy={offerY} r="3" fill="var(--verdict)" />
    </svg>
  );
}

// ── segmented control ──────────────────────────────────────────
function Segmented({ options, value, onChange }) {
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: `repeat(${options.length},1fr)`,
      gap: 3, background: 'var(--surface-2)', border: '1px solid var(--line)',
      borderRadius: 10, padding: 3,
    }}>
      {options.map(o => {
        const on = o.value === value;
        return (
          <button key={o.value} onClick={() => onChange(o.value)} style={{
            border: 'none', cursor: 'pointer', borderRadius: 8, padding: '7px 4px',
            font: '600 13px var(--sans)', letterSpacing: '0.01em',
            background: on ? 'var(--blue)' : 'transparent',
            color: on ? '#03101f' : 'var(--txt-dim)',
            transition: 'all .15s ease',
          }}>{o.label}</button>
        );
      })}
    </div>
  );
}

// ── stat block ─────────────────────────────────────────────────
function Stat({ label, value, sub, accent }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <span style={{ font: '500 10.5px var(--sans)', letterSpacing: '0.08em',
        textTransform: 'uppercase', color: 'var(--txt-faint)' }}>{label}</span>
      <span style={{ fontFamily: 'var(--mono)', fontSize: 17, fontWeight: 600,
        color: accent || 'var(--txt)', lineHeight: 1.15, whiteSpace: 'nowrap' }}>{value}</span>
      {sub && <span style={{ font: '500 11px var(--sans)', color: 'var(--txt-dim)' }}>{sub}</span>}
    </div>
  );
}

// ── card ───────────────────────────────────────────────────────
function Card({ children, style, glow }) {
  return (
    <div style={{
      background: 'var(--surface)', border: '1px solid var(--line)',
      borderRadius: 18, padding: 16,
      boxShadow: glow ? `0 0 0 1px ${glow}, 0 18px 40px -24px ${glow}` : '0 1px 0 rgba(255,255,255,0.02)',
      ...style,
    }}>{children}</div>
  );
}

// ── proof line (the "↑ PUSH …" / "◧ counter" rows) ────────────
function ProofLine({ icon, color, children }) {
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
      <span style={{ fontSize: 14, lineHeight: '20px', width: 16, textAlign: 'center',
        color: color, flexShrink: 0, fontWeight: 700 }}>{icon}</span>
      <span style={{ font: '400 13.5px/1.5 var(--sans)', color: 'var(--txt-dim)' }}>{children}</span>
    </div>
  );
}

window.FH = Object.assign(window.FH || {}, {
  VERDICT_META, LEVERAGE_META, Ticker, Sparkline, Segmented, Stat, Card, ProofLine,
});
