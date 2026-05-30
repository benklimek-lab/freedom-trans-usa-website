/* pages/quote.jsx — dedicated Get a Quote page */
window.__BASE = '';
function QuotePage() {
  const [sent, setSent] = useState(false);
  const field = { width: '100%', fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--navy)', padding: '13px 14px', border: '1px solid var(--line-strong)', borderRadius: 'var(--r-sm)', outline: 'none', boxSizing: 'border-box', background: '#fff' };
  const lbl = { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 12.5, letterSpacing: '.04em', color: 'var(--navy)', display: 'block', marginBottom: 7 };
  const assure = [['clock', 'Response in <1 business hour'], ['user-check', 'A dedicated dispatcher, not a bot'], ['lock', 'Your information stays private']];
  return (
    <>
      <PageBanner eyebrow="Request A Quote" title="Get A Rate. Move With Confidence."
        sub="Tell us about your freight and lanes. We'll get you a competitive, no-obligation quote — fast."
        img={IMG.dryvan} crumbs={[['Home', LINKS.home], ['Request A Quote', null]]} />
      <Section bg="alt">
        <div style={{ display: 'grid', gridTemplateColumns: '0.85fr 1.15fr', gap: 56, alignItems: 'start' }} className="ft-grid-2">
          <div>
            <Reveal><h2 className="ft-h2" style={{ marginBottom: 18 }}>Why Shippers Route Freedom First.</h2></Reveal>
            <Reveal delay={70}><p className="ft-body-lg" style={{ marginBottom: 28 }}>Asset-based capacity, real-time visibility, and one accountable partner from pickup to proof-of-delivery.</p></Reveal>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 30 }}>
              {assure.map(([ic, t], i) => (
                <Reveal key={t} delay={120 + i * 60} style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
                  <Icon name={ic} size={22} color="var(--red)" />
                  <span className="ft-body" style={{ fontSize: 15.5, color: 'var(--navy)' }}>{t}</span>
                </Reveal>
              ))}
            </div>
            <Reveal delay={320}>
              <div style={{ background: 'var(--navy)', borderRadius: 'var(--r-sm)', padding: '24px 26px' }}>
                <div className="ft-stat-label" style={{ color: 'var(--fg-invert-2)', marginBottom: 8 }}>Prefer to call?</div>
                <a href="tel:6782070710" style={{ fontFamily: 'var(--font-stat)', fontWeight: 700, fontSize: 26, color: '#fff', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}><Icon name="phone" size={20} color="var(--gold)" />678-207-0710</a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <div style={{ background: '#fff', borderRadius: 'var(--r-md)', padding: 34, boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)' }}>
              {!sent ? (
                <form onSubmit={e => { e.preventDefault(); setSent(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }} className="ft-form-grid">
                    <div><label style={lbl}>Company</label><input style={field} required placeholder="Company name" /></div>
                    <div><label style={lbl}>Contact Name</label><input style={field} required placeholder="Your name" /></div>
                    <div><label style={lbl}>Email</label><input style={field} type="email" required placeholder="you@company.com" /></div>
                    <div><label style={lbl}>Phone</label><input style={field} type="tel" placeholder="(000) 000-0000" /></div>
                    <div><label style={lbl}>Origin</label><input style={field} required placeholder="City, ST" /></div>
                    <div><label style={lbl}>Destination</label><input style={field} required placeholder="City, ST" /></div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }} className="ft-form-grid">
                    <div><label style={lbl}>Freight Type</label><select style={{ ...field, appearance: 'auto' }}>{['Full Truckload (FTL)', 'Less-Than-Truckload (LTL)', 'Refrigerated / Reefer', 'Flatbed & Open Deck', 'Expedited', 'Power Only', 'Port Drayage'].map(o => <option key={o}>{o}</option>)}</select></div>
                    <div><label style={lbl}>Ship Date</label><input style={field} type="text" placeholder="MM / DD / YYYY" /></div>
                  </div>
                  <div style={{ marginBottom: 20 }}>
                    <label style={lbl}>Details <span style={{ color: 'var(--steel)', fontWeight: 400 }}>(weight, commodity, volume)</span></label>
                    <textarea style={{ ...field, resize: 'vertical', minHeight: 90 }} placeholder="Tell us what you're moving…" />
                  </div>
                  <Button variant="primary" big full type="submit" icon="arrow-right">Request A Quote</Button>
                </form>
              ) : (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <div style={{ width: 68, height: 68, borderRadius: '50%', background: 'rgba(16,122,80,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}><Icon name="check" size={34} color="#107A50" /></div>
                  <h3 className="ft-h3" style={{ marginBottom: 10 }}>Quote request received.</h3>
                  <p className="ft-body" style={{ fontSize: 15.5, marginBottom: 24 }}>A dedicated dispatcher is reviewing your request and will respond within one business hour.</p>
                  <Button variant="secondary" onClick={() => setSent(false)}>Submit Another</Button>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(
  <><MegaHeader active="shippers" /><QuotePage /><SiteFooter /><QuoteHost /></>
);
