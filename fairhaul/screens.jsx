// screens.jsx — FairHaul screens
const { useState: useStateS } = React;

function _money(n){ return '$' + Math.round(n).toLocaleString('en-US'); }
function _rpm(n){ return '$' + n.toFixed(2); }

// ════════════════════════════════════════════════════════════════
// RATE VERDICT  (§3.1 / §6.1–6.5) — the hero
// ════════════════════════════════════════════════════════════════
function RateScreen({ laneId, total, setTotal, setLaneId }) {
  const E = window.FairHaulEngine, { Sparkline, Segmented, Stat, Card, ProofLine, Ticker, VERDICT_META, LEVERAGE_META } = window.FH;
  const lane = E.LANES[laneId];
  const offerRpm = total / lane.miles;
  const v = E.rateVerdict(offerRpm, lane.series);
  const lev = E.leverageRead(lane.otriPct, lane.haul);
  const ctr = E.counter(offerRpm, v, lev, lane.dayOverDay);
  const conf = E.confidence(lane.series);
  const vm = VERDICT_META[v.verdict], lm = LEVERAGE_META[lev];

  const headline = {
    LOWBALL: `${_rpm(offerRpm)}/mi is under the floor for this lane.`,
    FAIR: `${_rpm(offerRpm)}/mi sits inside the fair band for this lane.`,
    STRONG: `${_rpm(offerRpm)}/mi is above market — strong load.`,
  }[v.verdict];

  // slider bounds: 70%–120% of market midpoint
  const lo = Math.round(v.p50 * lane.miles * 0.70);
  const hi = Math.round(v.p50 * lane.miles * 1.20);
  const laneIds = Object.keys(E.LANES);

  return (
    <div style={{ '--verdict': vm.color, display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* ── offer editor ── */}
      <Card style={{ padding: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <span style={{ font: '600 10.5px var(--sans)', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--txt-faint)' }}>The offer</span>
          <button onClick={() => setLaneId(laneIds[(laneIds.indexOf(laneId) + 1) % laneIds.length])}
            style={{ border: '1px solid var(--line)', background: 'var(--surface-2)', color: 'var(--txt-dim)',
              font: '600 11px var(--sans)', borderRadius: 7, padding: '4px 9px', cursor: 'pointer', display: 'flex', gap: 5, alignItems: 'center' }}>
            <span style={{ color: 'var(--blue)' }}>⇄</span> Try another lane
          </button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <span style={{ font: '600 17px var(--sans)', color: 'var(--txt)' }}>{lane.origin.split(',')[0]}</span>
          <svg width="22" height="10" viewBox="0 0 22 10"><path d="M0 5h19m0 0l-4-4m4 4l-4 4" stroke="var(--blue)" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span style={{ font: '600 17px var(--sans)', color: 'var(--txt)' }}>{lane.dest.split(',')[0]}</span>
          <span style={{ marginLeft: 'auto', font: '500 12px var(--sans)', color: 'var(--txt-faint)', whiteSpace: 'nowrap' }}>{lane.equip} · {lane.miles} mi</span>
        </div>
        {/* offered total */}
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 8 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 30, fontWeight: 600, color: 'var(--txt)' }}>{_money(total)}</span>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 14, color: 'var(--txt-dim)' }}>{_rpm(offerRpm)}/mi</span>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {[-25, +25].map(d => (
              <button key={d} onClick={() => setTotal(Math.max(lo, Math.min(hi, total + d)))}
                style={{ width: 32, height: 32, borderRadius: 9, border: '1px solid var(--line)', background: 'var(--surface-2)',
                  color: 'var(--txt)', font: '600 17px var(--sans)', cursor: 'pointer' }}>{d < 0 ? '–' : '+'}</button>
            ))}
          </div>
        </div>
        <input type="range" min={lo} max={hi} step={5} value={total}
          onChange={e => setTotal(+e.target.value)}
          style={{ width: '100%', accentColor: vm.color, height: 4 }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', font: '500 10px var(--mono)', color: 'var(--txt-faint)', marginTop: 2 }}>
          <span>drag to test the broker's number</span><span>{_money(hi)}</span>
        </div>
      </Card>

      {/* ── verdict hero ── */}
      <Card glow={vm.glow} style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '16px 16px 14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <span style={{ font: '700 20px var(--sans)', letterSpacing: '0.02em', color: vm.color }}>{vm.label}</span>
            <span style={{ width: 9, height: 9, borderRadius: 9, background: vm.color, boxShadow: `0 0 10px ${vm.color}` }} />
            <span style={{ marginLeft: 'auto', font: '600 10px var(--sans)', letterSpacing: '0.06em',
              color: 'var(--txt-faint)', border: '1px solid var(--line)', borderRadius: 6, padding: '3px 7px' }}>
              {conf} CONFIDENCE
            </span>
          </div>
          <p style={{ font: '500 15px/1.4 var(--sans)', color: 'var(--txt)', margin: '0 0 14px' }}>{headline}</p>
          <Sparkline series={lane.series} offer={offerRpm} band={v} accent="var(--txt-dim)" />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, paddingTop: 13, borderTop: '1px solid var(--line)' }}>
            <Stat label="Lane band · 21d" value={`${_rpm(v.p25)}–${_rpm(v.p75)}`} sub="$/mi p25–p75" />
            <Stat label="Your offer" value={`${v.pct}th`} sub={v.pct < 25 ? `bottom ${v.pct || '<5'}%` : 'percentile'} accent={vm.color} />
          </div>
        </div>

        {/* leverage + counter proof block */}
        <div style={{ background: 'var(--surface-2)', borderTop: '1px solid var(--line)', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <ProofLine icon={lm.arrow} color={lm.color}>
            <b style={{ color: lm.color, fontWeight: 700 }}>{lm.label}</b> — {lm.verb}. <span style={{ color: 'var(--txt-faint)' }}>(OTRI {lane.otri}%, {lane.otriTrend})</span>
          </ProofLine>
          <ProofLine icon="◧" color="var(--blue)">
            Counter at <b style={{ color: 'var(--txt)', fontFamily: 'var(--mono)' }}>{_rpm(ctr.low)}–{_rpm(ctr.high)}/mi</b>{' '}
            (<span style={{ fontFamily: 'var(--mono)', color: 'var(--txt)' }}>{_money(ctr.low * lane.miles)}–{_money(ctr.high * lane.miles)}</span>).
            Midpoint <b style={{ color: 'var(--blue)', fontFamily: 'var(--mono)' }}>{_rpm(ctr.target)}</b>.
          </ProofLine>
        </div>
      </Card>

      {/* ── data provenance ── */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', padding: '0 2px' }}>
        <span style={{ font: '500 10.5px var(--sans)', color: 'var(--txt-faint)' }}>via SONAR</span>
        <Ticker>TRAC.{lane.originMkt}-{lane.destMkt}</Ticker>
        <Ticker>OTRI.{lane.originMkt}</Ticker>
        <Ticker>HAUL.{lane.originMkt}</Ticker>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
// POINT THE TRUCK  (§3.2 / §6.7) — blue-to-blue reposition
// ════════════════════════════════════════════════════════════════
function RepositionScreen() {
  const E = window.FairHaulEngine, { Card, Ticker } = window.FH;
  const R = E.REPOSITION;
  const oddsColor = { good: 'var(--green)', fair: 'var(--amber)', weak: 'var(--red)' };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Card style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 11, background: 'var(--blue-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--line)' }}>
          <span style={{ fontSize: 18 }}>🚚</span>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ font: '600 15px var(--sans)', color: 'var(--txt)' }}>You're empty in {R.from.split(',')[0]}</div>
          <div style={{ font: '400 12px var(--sans)', color: 'var(--txt-dim)' }}>Markets ranked by rate, tightness &amp; headhaul</div>
        </div>
      </Card>

      {/* blue-to-blue legend */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '0 2px' }}>
        <span style={{ width: 8, height: 8, borderRadius: 8, background: 'var(--blue)', boxShadow: '0 0 8px var(--blue)' }} />
        <span style={{ font: '500 11.5px var(--sans)', color: 'var(--txt-dim)' }}>
          <b style={{ color: 'var(--blue)' }}>Blue market</b> = strong headhaul. Run blue-to-blue to stay loaded.
        </span>
      </div>

      {R.markets.map((m, i) => (
        <Card key={m.code} glow={m.blue ? 'var(--blue-glow)' : null} style={{ padding: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 10 }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--txt-faint)', width: 14, flexShrink: 0 }}>{i + 1}</span>
            {m.blue && <span style={{ width: 8, height: 8, borderRadius: 8, background: 'var(--blue)', boxShadow: '0 0 8px var(--blue)', flexShrink: 0 }} />}
            <span style={{ font: '600 15px var(--sans)', color: 'var(--txt)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m.mkt}</span>
            <span style={{ marginLeft: 'auto', font: '700 11px var(--sans)', letterSpacing: '0.04em', whiteSpace: 'nowrap', flexShrink: 0,
              color: oddsColor[m.odds], textTransform: 'uppercase' }}>{m.odds} odds</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 11 }}>
            {[['Outbound', _rpm(m.rate) + '/mi'], ['OTRI', m.otri + '%'], ['HAUL', (m.haul > 0 ? '+' : '') + m.haul]].map(([k, val]) => (
              <div key={k} style={{ background: 'var(--surface-2)', border: '1px solid var(--line)', borderRadius: 9, padding: '7px 9px' }}>
                <div style={{ font: '500 9.5px var(--sans)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--txt-faint)' }}>{k}</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 15, fontWeight: 600,
                  color: k === 'HAUL' ? (m.haul > 0 ? 'var(--blue)' : 'var(--red)') : 'var(--txt)' }}>{val}</div>
              </div>
            ))}
          </div>
          <div style={{ font: '400 12.5px var(--sans)', color: 'var(--txt-dim)' }}>
            {m.deadhead}-mi deadhead · ~{_money(m.fuel)} fuel.{' '}
            <span style={{ color: 'var(--txt-faint)' }}>
              {m.blue ? 'Tight market, good chance to reload.' : m.haul < 0 ? 'Backhaul — you fight for outbound.' : 'Balanced — reloads exist but no edge.'}
            </span>
          </div>
        </Card>
      ))}
      <p style={{ font: '400 11px/1.5 var(--sans)', color: 'var(--txt-faint)', textAlign: 'center', margin: '2px 12px 0' }}>
        SONAR shows capacity is tight — not that a specific load exists. Framed as odds, never a promise.
      </p>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
// HEADING HOME  (§3.3 / §6.6)
// ════════════════════════════════════════════════════════════════
function HomeScreen({ on, setOn }) {
  const E = window.FairHaulEngine, { Card } = window.FH;
  const h = E.HOME_OFFER;
  const offerRpm = h.total / h.miles;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* home pin + toggle */}
      <Card style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: 20 }}>🏠</span>
        <div style={{ flex: 1 }}>
          <div style={{ font: '600 14px var(--sans)', color: 'var(--txt)' }}>Home · {h.home}</div>
          <div style={{ font: '400 12px var(--sans)', color: 'var(--txt-dim)' }}>Tag loads by progress toward home</div>
        </div>
        <button onClick={() => setOn(!on)} style={{
          width: 48, height: 28, borderRadius: 999, border: 'none', cursor: 'pointer', position: 'relative',
          background: on ? 'var(--blue)' : 'var(--surface-2)', transition: 'background .2s', flexShrink: 0,
        }}>
          <span style={{ position: 'absolute', top: 3, left: on ? 23 : 3, width: 22, height: 22, borderRadius: 999,
            background: '#fff', transition: 'left .2s', boxShadow: '0 1px 3px rgba(0,0,0,0.4)' }} />
        </button>
      </Card>

      {on ? (
        <Card glow="var(--blue-glow)" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '16px 16px 14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <span style={{ font: '600 17px var(--sans)', color: 'var(--txt)' }}>{h.origin.split(',')[0]}</span>
              <svg width="22" height="10" viewBox="0 0 22 10"><path d="M0 5h19m0 0l-4-4m4 4l-4 4" stroke="var(--blue)" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <span style={{ font: '600 17px var(--sans)', color: 'var(--txt)' }}>{h.dest.split(',')[0]}</span>
              <span style={{ marginLeft: 'auto', font: '500 12px var(--sans)', color: 'var(--txt-faint)', whiteSpace: 'nowrap' }}>{h.miles} mi</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '9px 12px', borderRadius: 11,
              background: 'var(--blue-glow)', border: '1px solid var(--line)', marginBottom: 14 }}>
              <span style={{ fontSize: 15 }}>🏠</span>
              <span style={{ font: '700 14px var(--sans)', color: 'var(--blue)', letterSpacing: '0.02em' }}>HOME-BOUND</span>
              <span style={{ marginLeft: 'auto', fontFamily: 'var(--mono)', fontSize: 15, fontWeight: 600, color: 'var(--blue)' }}>{h.milesCloser} mi closer</span>
            </div>

            {/* rate vs home — side by side, never hidden */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div style={{ background: 'var(--surface-2)', border: '1px solid var(--line)', borderRadius: 11, padding: 12 }}>
                <div style={{ font: '500 10px var(--sans)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--txt-faint)', marginBottom: 5 }}>The rate</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 18, fontWeight: 600, color: 'var(--txt)' }}>{_rpm(offerRpm)}<span style={{ fontSize: 12, color: 'var(--txt-dim)' }}>/mi</span></div>
                <div style={{ font: '500 11.5px var(--sans)', color: 'var(--amber)', marginTop: 3 }}>{_money(h.costOfHome)} under market</div>
              </div>
              <div style={{ background: 'var(--surface-2)', border: '1px solid var(--line)', borderRadius: 11, padding: 12 }}>
                <div style={{ font: '500 10px var(--sans)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--txt-faint)', marginBottom: 5 }}>The trade</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 18, fontWeight: 600, color: 'var(--blue)' }}>Home Sat</div>
                <div style={{ font: '500 11.5px var(--sans)', color: 'var(--txt-dim)', marginTop: 3 }}>cost of getting home</div>
              </div>
            </div>
          </div>

          <div style={{ background: 'var(--surface-2)', borderTop: '1px solid var(--line)', padding: '13px 16px', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <span style={{ color: 'var(--green)', fontSize: 14, fontWeight: 700 }}>↻</span>
            <span style={{ font: '400 13px/1.5 var(--sans)', color: 'var(--txt-dim)' }}>
              <b style={{ color: 'var(--txt)' }}>{h.dest.split(',')[0]} has freight heading your way</b> — keep earning toward home instead of deadheading in.
            </span>
          </div>
        </Card>
      ) : (
        <Card style={{ padding: 24, textAlign: 'center' }}>
          <div style={{ fontSize: 26, marginBottom: 8 }}>🧭</div>
          <div style={{ font: '500 13.5px/1.5 var(--sans)', color: 'var(--txt-dim)' }}>Heading Home is off. Flip it on to tag every offer with miles-closer and whether the drop keeps you earning toward {h.home.split(',')[0]}.</div>
        </Card>
      )}
      {on && (
        <p style={{ font: '400 11px/1.5 var(--sans)', color: 'var(--txt-faint)', textAlign: 'center', margin: '2px 12px 0' }}>
          Never a "home by Friday" promise — only miles closer and loads in your home direction, which the data can support.
        </p>
      )}
    </div>
  );
}

window.FH = Object.assign(window.FH || {}, { RateScreen, RepositionScreen, HomeScreen });
