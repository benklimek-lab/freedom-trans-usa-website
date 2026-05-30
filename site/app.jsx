/* app.jsx — homepage composition (shared chrome) + Tweaks */
window.__BASE = '';

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "heroVariant": "emblem",
  "accent": "#4E82C0",
  "corners": "squared",
  "reveals": true
}/*EDITMODE-END*/;

const CORNER_MAP = {
  squared: { '--r-xs': '2px', '--r-sm': '4px', '--r-md': '6px', '--r-lg': '10px' },
  rounded: { '--r-xs': '6px', '--r-sm': '10px', '--r-md': '14px', '--r-lg': '20px' },
};

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty('--gold', t.accent);
    r.style.setProperty('--gold-600', t.accent);
    r.style.setProperty('--accent-2', t.accent);
    const c = CORNER_MAP[t.corners] || CORNER_MAP.squared;
    Object.entries(c).forEach(([k, v]) => r.style.setProperty(k, v));
  }, [t.accent, t.corners]);

  window.__ftReveal = t.reveals;

  return (
    <div id="top">
      <MegaHeader variant="transparent" active="home" />
      <div key={String(t.reveals)}>
        <Hero variant={t.heroVariant} onQuote={openQuote} />
        <Recognitions />
        <TrustBar />
        <ShipperCarrier onQuote={openQuote} />
        <Services />
        <WhyFreedom />
        <Process />
        <Fleet />
        <Technology />
        <Safety />
        <Industries />
        <Coverage />
        <BrandBanner />
        <Testimonials />
        <CarrierCallout />
        <News />
        <FinalCTA />
        <SiteFooter />
      </div>
      <QuoteHost />

      <TweaksPanel>
        <TweakSection label="Layout" />
        <TweakRadio label="Hero style" value={t.heroVariant}
          options={['emblem', 'cinematic', 'split', 'centered']}
          onChange={v => setTweak('heroVariant', v)} />
        <TweakRadio label="Corners" value={t.corners}
          options={['squared', 'rounded']}
          onChange={v => setTweak('corners', v)} />
        <TweakSection label="Brand" />
        <TweakColor label="Premium accent" value={t.accent}
          options={['#4E82C0', '#5B6B7E', '#2C8C86', '#1E5A8A']}
          onChange={v => setTweak('accent', v)} />
        <TweakSection label="Motion" />
        <TweakToggle label="Scroll reveals" value={t.reveals}
          onChange={v => setTweak('reveals', v)} />
      </TweaksPanel>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
