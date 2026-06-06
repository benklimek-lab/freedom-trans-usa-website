// app.jsx — FairHaul shell: top bar, tab nav, state, tweaks
const { useState: useStateA, useEffect: useEffectA } = React;

const FH_TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#2E90FA",
  "bgTone": "midnight",
  "monoNumbers": true
}/*EDITMODE-END*/;

const BG_TONES = {
  midnight: { bg: '#0A1521', bg2: '#0E1C2B', surface: '#122334', surface2: '#16293C' },
  carbon:   { bg: '#0B0F14', bg2: '#11161D', surface: '#161D26', surface2: '#1C242F' },
  slate:    { bg: '#0D1620', bg2: '#13202D', surface: '#172838', surface2: '#1D3145' },
};

function TabBar({ active, setActive }) {
  const tabs = [
    { id: 'rate',  label: 'Rate',       icon: (c) => <path d="M3 13l4-4 3 3 6-7" stroke={c} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/> },
    { id: 'repo',  label: 'Reposition', icon: (c) => <><circle cx="10" cy="10" r="7.5" stroke={c} strokeWidth="2" fill="none"/><path d="M10 5l2 5-5 2 3-7z" fill={c}/></> },
    { id: 'home',  label: 'Home',       icon: (c) => <path d="M3 9l7-6 7 6v8a1 1 0 01-1 1h-3v-5H7v5H4a1 1 0 01-1-1V9z" stroke={c} strokeWidth="1.8" fill="none" strokeLinejoin="round"/> },
  ];
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: 'repeat(3,1fr)',
      borderTop: '1px solid var(--line)', background: 'var(--bg2)',
      padding: '8px 8px 22px', flexShrink: 0,
    }}>
      {tabs.map(t => {
        const on = active === t.id;
        const c = on ? 'var(--blue)' : 'var(--txt-faint)';
        return (
          <button key={t.id} onClick={() => setActive(t.id)} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, padding: '4px 0',
          }}>
            <svg width="22" height="22" viewBox="0 0 20 20">{t.icon(c)}</svg>
            <span style={{ font: `${on ? 600 : 500} 10.5px var(--sans)`, color: c, letterSpacing: '0.01em' }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function App() {
  const [t, setTweak] = useTweaks(FH_TWEAK_DEFAULTS);
  const [active, setActive] = useStateA('rate');
  const [laneId, setLaneId] = useStateA('DAL-ATL');
  const [totals, setTotals] = useStateA({
    'DAL-ATL': 1700, 'CHI-DET': 745, 'LAX-PHX': 1240,
  });
  const [headingHome, setHeadingHome] = useStateA(true);

  // apply tweaks -> CSS vars on the root
  useEffectA(() => {
    const tone = BG_TONES[t.bgTone] || BG_TONES.midnight;
    const r = document.getElementById('fh-root');
    if (!r) return;
    r.style.setProperty('--blue', t.accent);
    r.style.setProperty('--blue-glow', t.accent + '2e');
    r.style.setProperty('--bg', tone.bg);
    r.style.setProperty('--bg2', tone.bg2);
    r.style.setProperty('--surface', tone.surface);
    r.style.setProperty('--surface2', tone.surface2);
    r.style.setProperty('--surface-2', tone.surface2);
    r.style.setProperty('--mono', t.monoNumbers ? "'IBM Plex Mono', monospace" : "'IBM Plex Sans', sans-serif");
  }, [t.accent, t.bgTone, t.monoNumbers]);

  const lane = window.FairHaulEngine.LANES[laneId];
  const setTotal = (val) => setTotals(s => ({ ...s, [laneId]: val }));

  const titles = {
    rate: ['Rate Verdict', 'Is this load fair — and how hard can you push?'],
    repo: ['Point the Truck', 'Reposition empty toward your best next load'],
    home: ['Heading Home', 'Weigh the rate against getting home'],
  };
  const [title, sub] = titles[active];

  return (
    <div id="fh-root" className="fh-root" style={{
      width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
      background: 'var(--bg)', color: 'var(--txt)',
    }}>
      {/* top bar */}
      <div style={{ padding: '54px 18px 12px', flexShrink: 0, background: 'var(--bg)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 14 }}>
          <span style={{ position: 'relative', width: 16, height: 16, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ position: 'absolute', width: 16, height: 16, borderRadius: 16, border: '1.5px solid var(--blue)', opacity: 0.35 }} />
            <span style={{ width: 7, height: 7, borderRadius: 7, background: 'var(--blue)', boxShadow: '0 0 8px var(--blue)' }} />
          </span>
          <span style={{ font: '700 16px var(--sans)', letterSpacing: '-0.01em', color: 'var(--txt)' }}>FairHaul</span>
          <span style={{ font: '500 10px var(--sans)', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--txt-faint)', marginTop: 2 }}>rate copilot</span>
          <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 5, font: '500 10.5px var(--mono)', color: 'var(--txt-dim)' }}>
            <span style={{ width: 6, height: 6, borderRadius: 6, background: 'var(--green)', boxShadow: '0 0 6px var(--green)' }} />
            live · SONAR
          </span>
        </div>
        <h1 style={{ font: '700 26px/1.1 var(--sans)', letterSpacing: '-0.02em', color: 'var(--txt)', margin: '0 0 4px' }}>{title}</h1>
        <p style={{ font: '400 13px/1.4 var(--sans)', color: 'var(--txt-dim)', margin: 0 }}>{sub}</p>
      </div>

      {/* scroll content */}
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', padding: '6px 16px 24px' }}>
        {active === 'rate' && <FH.RateScreen laneId={laneId} total={totals[laneId]} setTotal={setTotal} setLaneId={setLaneId} />}
        {active === 'repo' && <FH.RepositionScreen />}
        {active === 'home' && <FH.HomeScreen on={headingHome} setOn={setHeadingHome} />}
      </div>

      <TabBar active={active} setActive={setActive} />

      <TweaksPanel>
        <TweakSection label="Brand" />
        <TweakColor label="Accent" value={t.accent}
          options={['#2E90FA', '#00B3E6', '#3D7BFF', '#28C485']}
          onChange={v => setTweak('accent', v)} />
        <TweakRadio label="Background" value={t.bgTone}
          options={['midnight', 'carbon', 'slate']}
          onChange={v => setTweak('bgTone', v)} />
        <TweakSection label="Numbers" />
        <TweakToggle label="Monospace figures" value={t.monoNumbers}
          onChange={v => setTweak('monoNumbers', v)} />
      </TweaksPanel>
    </div>
  );
}

function Mount() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: 28, boxSizing: 'border-box' }}>
      <IOSDevice dark>
        <App />
      </IOSDevice>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<Mount />);
