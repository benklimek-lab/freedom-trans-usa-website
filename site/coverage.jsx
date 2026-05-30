/* coverage.jsx — nationwide coverage: halftone US dot-map + hubs + animated lanes */

/* Continental US outline (normalized 0..100 x, 0..62 y), traced clockwise. */
const US_POLY = [
  [6,12],[10,9],[40,7],[62,7],[66,11],[70,9],[74,13],[78,9],[84,8],[87,13],
  [89,17],[91,22],[90,26],[88,30],[90,33],[89,38],[91,41],[90,47],[87,49],
  [85,45],[84,41],[80,41],[74,43],[70,44],[68,46],[64,44],[62,47],[59,50],
  [56,46],[54,47],[50,44],[44,44],[34,44],[26,43],[20,41],[17,37],[14,33],
  [15,28],[12,22],[10,17],
];

/* Freight hubs [x, y, label, isHQ] */
const HUBS = [
  [12,11,'Seattle',false],[17,37,'Los Angeles',false],[56,42,'Dallas · TX Terminal',false],
  [80,37,'Atlanta · HQ',true],[68,19,'Chicago',false],[88,20,'New York',false],
];
/* lane connections by hub index */
const LANES = [[1,2],[2,3],[3,5],[4,3],[0,4],[2,4],[1,4]];

function pointInPoly(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
    const hit = ((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
    if (hit) inside = !inside;
  }
  return inside;
}

function Coverage() {
  const S = 10; // scale normalized → viewBox units (1000 x 620)
  const dots = React.useMemo(() => {
    const out = [];
    const step = 1.85;
    for (let y = 6; y <= 51; y += step) {
      for (let x = 4; x <= 92; x += step) {
        if (!pointInPoly(x, y, US_POLY)) continue;
        // distance to nearest hub
        let dmin = 999;
        HUBS.forEach(h => { const d = Math.hypot(h[0] - x, h[1] - y); if (d < dmin) dmin = d; });
        out.push({ x: x * S, y: y * S, near: dmin < 6 });
      }
    }
    return out;
  }, []);

  const stats = [['48', 'States Served'], ['2', 'Operating Terminals'], ['24/7', 'Live Dispatch']];

  return (
    <Section bg="navyDeep" id="coverage" style={{ overflow: 'hidden' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '0.85fr 1.15fr', gap: 48, alignItems: 'center' }} className="ft-grid-2 ft-cov-grid">
        <div>
          <Reveal><Eyebrow invert>Nationwide Coverage</Eyebrow></Reveal>
          <Reveal delay={70}><h2 className="ft-h2" style={{ color: '#fff', marginTop: 18, marginBottom: 16 }}>All Roads Lead To Freedom.</h2></Reveal>
          <Reveal delay={140}>
            <p className="ft-body-lg" style={{ color: 'var(--fg-invert-2)', marginBottom: 34 }}>
              From our Gainesville, Georgia headquarters and Texas Terminal, we move
              freight across all 48 contiguous states — asset-based capacity backed by
              a vetted national carrier network.
            </p>
          </Reveal>
          <Reveal delay={210}>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              {stats.map(([n, l]) => (
                <div key={l} style={{
                  background: 'var(--navy-700)', border: '1px solid rgba(255,255,255,.12)',
                  borderRadius: 'var(--r-sm)', padding: '18px 22px', minWidth: 120,
                }}>
                  <div className="ft-stat" style={{ color: '#fff', fontSize: 38 }}>{n}</div>
                  <div className="ft-stat-label" style={{ color: 'var(--fg-invert-2)', marginTop: 6 }}>{l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={120} style={{ position: 'relative' }}>
          <svg viewBox="0 0 1000 620" style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}>
            <defs>
              <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--gold)" stopOpacity="0.55" />
                <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* dots */}
            {dots.map((d, i) => (
              <circle key={i} cx={d.x} cy={d.y} r={d.near ? 3.4 : 2.6}
                fill={d.near ? 'var(--gold)' : 'rgba(255,255,255,0.22)'}
                opacity={d.near ? 0.85 : 1} />
            ))}
            {/* lanes */}
            {LANES.map(([a, b], i) => {
              const A = HUBS[a], B = HUBS[b];
              return (
                <line key={i} x1={A[0] * S} y1={A[1] * S} x2={B[0] * S} y2={B[1] * S}
                  stroke="var(--gold)" strokeWidth="1.4" strokeOpacity="0.5"
                  strokeDasharray="3 9" strokeLinecap="round" className="ft-lane" />
              );
            })}
            {/* hubs */}
            {HUBS.map((h, i) => (
              <g key={i}>
                <circle cx={h[0] * S} cy={h[1] * S} r="34" fill="url(#hubGlow)" />
                <circle cx={h[0] * S} cy={h[1] * S} r={h[3] ? 11 : 7} fill="var(--gold)" className="ft-hub-pulse" style={{ transformOrigin: `${h[0] * S}px ${h[1] * S}px`, animationDelay: `${i * 0.4}s` }} />
                <circle cx={h[0] * S} cy={h[1] * S} r={h[3] ? 5 : 3.5} fill="#fff" />
                <text x={h[0] * S} y={h[1] * S - 20} textAnchor="middle"
                  style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: h[3] ? 20 : 17, letterSpacing: '.04em', fill: h[3] ? 'var(--gold)' : 'rgba(255,255,255,.86)' }}>
                  {h[2]}
                </text>
              </g>
            ))}
          </svg>
        </Reveal>
      </div>
    </Section>
  );
}
window.Coverage = Coverage;
