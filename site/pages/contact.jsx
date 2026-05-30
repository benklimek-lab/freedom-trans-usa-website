/* pages/contact.jsx */
window.__BASE = '';
function ContactForm() {
  const [sent, setSent] = useState(false);
  const field = { width: '100%', fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--navy)', padding: '13px 14px', border: '1px solid var(--line-strong)', borderRadius: 'var(--r-sm)', outline: 'none', boxSizing: 'border-box', background: '#fff' };
  const lbl = { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 12.5, letterSpacing: '.04em', color: 'var(--navy)', display: 'block', marginBottom: 7 };
  return (
    <div style={{ background: '#fff', borderRadius: 'var(--r-md)', padding: 32, boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)' }}>
      {!sent ? (
        <form onSubmit={e => { e.preventDefault(); setSent(true); }}>
          <div className="ft-eyebrow" style={{ marginBottom: 18 }}>Send Us A Message</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }} className="ft-form-grid">
            <div><label style={lbl}>Name</label><input style={field} required placeholder="Full name" /></div>
            <div><label style={lbl}>Company</label><input style={field} placeholder="Company name" /></div>
            <div><label style={lbl}>Email</label><input style={field} type="email" required placeholder="you@company.com" /></div>
            <div><label style={lbl}>Phone</label><input style={field} type="tel" placeholder="(000) 000-0000" /></div>
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={lbl}>How can we help?</label>
            <select style={{ ...field, appearance: 'auto' }}>{['Request a quote', 'Become a carrier', 'Driver / careers', 'Existing shipment', 'General inquiry'].map(o => <option key={o}>{o}</option>)}</select>
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={lbl}>Message</label>
            <textarea style={{ ...field, resize: 'vertical', minHeight: 110 }} required placeholder="Tell us about your freight, lanes, or question…" />
          </div>
          <Button variant="primary" big full type="submit" icon="arrow-right">Send Message</Button>
        </form>
      ) : (
        <div style={{ textAlign: 'center', padding: '40px 0' }}>
          <div style={{ width: 68, height: 68, borderRadius: '50%', background: 'rgba(16,122,80,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}><Icon name="check" size={34} color="#107A50" /></div>
          <h3 className="ft-h3" style={{ marginBottom: 10 }}>Message sent.</h3>
          <p className="ft-body" style={{ fontSize: 15.5, marginBottom: 24 }}>Thanks for reaching out. Our team will get back to you within one business hour.</p>
          <Button variant="secondary" onClick={() => setSent(false)}>Send Another</Button>
        </div>
      )}
    </div>
  );
}
function InfoRow({ icon, label, children }) {
  return (
    <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
      <div style={{ width: 46, height: 46, borderRadius: 'var(--r-sm)', background: 'var(--navy)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon name={icon} size={20} color="var(--gold)" /></div>
      <div><div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--steel)', marginBottom: 4 }}>{label}</div>{children}</div>
    </div>
  );
}
function ContactPage() {
  const big = { fontFamily: 'var(--font-stat)', fontWeight: 700, fontSize: 22, color: 'var(--navy)', letterSpacing: '.02em', textDecoration: 'none' };
  const body = { fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--slate)', lineHeight: 1.6 };
  return (
    <>
      <PageBanner eyebrow="Contact" title="Let's Move Your Freight."
        sub="Quotes, carrier setup, driver questions, or existing shipments — reach a real person, fast."
        img={IMG.warehouse} crumbs={[['Home', LINKS.home], ['Contact', null]]} />
      <Section bg="alt">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 56, alignItems: 'start' }} className="ft-grid-2">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
            <Reveal><InfoRow icon="phone" label="24/7 Dispatch"><a href="tel:6782070710" style={big}>678-207-0710</a></InfoRow></Reveal>
            <Reveal delay={60}><InfoRow icon="mail" label="Email"><a href="mailto:dispatch@freedomtransusa.com" style={{ ...body, color: 'var(--red)', textDecoration: 'none' }}>dispatch@freedomtransusa.com</a></InfoRow></Reveal>
            <Reveal delay={120}><InfoRow icon="map-pin" label="Headquarters"><div style={body}>905 Grove Street<br />Gainesville, GA 30501</div></InfoRow></Reveal>
            <Reveal delay={180}><InfoRow icon="building-2" label="Texas Terminal"><div style={body}>Southern corridor &amp; cross-border operations</div></InfoRow></Reveal>
            <Reveal delay={240}><InfoRow icon="clock" label="Hours"><div style={body}>Dispatch: 24 / 7 / 365<br />Office: Mon–Fri, 8am–6pm ET</div></InfoRow></Reveal>
            <Reveal delay={300}>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', paddingTop: 6 }}>
                <Button variant="secondary" onClick={() => { window.location.href = LINKS.quote; }}>Request A Quote</Button>
                <Button variant="secondary" onClick={() => { window.location.href = LINKS.carriers; }}>Become A Carrier</Button>
              </div>
            </Reveal>
          </div>
          <Reveal delay={120}><ContactForm /></Reveal>
        </div>
      </Section>
      <CTABand title="Prefer To Talk Now?" sub="Our dispatch team is standing by, 24/7." primaryLabel="Request A Quote" secondaryLabel="Call 678-207-0710" secondaryHref={LINKS.contact} />
    </>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(
  <><MegaHeader active="contact" /><ContactPage /><SiteFooter /><QuoteHost /></>
);
