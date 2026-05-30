/* pages/driver-application.jsx */
window.__BASE = '';
function DriverApplication() {
  const [sent, setSent] = useState(false);
  const field = { width: '100%', fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--navy)', padding: '13px 14px', border: '1px solid var(--line-strong)', borderRadius: 'var(--r-sm)', outline: 'none', boxSizing: 'border-box', background: '#fff' };
  const lbl = { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 12.5, letterSpacing: '.04em', color: 'var(--navy)', display: 'block', marginBottom: 7 };
  const Group = ({ label, children }) => <div><label style={lbl}>{label}</label>{children}</div>;
  return (
    <Section bg="alt">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 56, alignItems: 'start' }} className="ft-grid-2">
        <div>
          <Reveal><Eyebrow>Driver Application</Eyebrow></Reveal>
          <Reveal delay={70}><h2 className="ft-h2" style={{ marginTop: 18, marginBottom: 16 }}>Let's Get You Rolling.</h2></Reveal>
          <Reveal delay={140}><p className="ft-body-lg" style={{ marginBottom: 26 }}>Tell us a bit about your experience. A recruiter will reach out the same business day — no endless forms, no runaround.</p></Reveal>
          <Reveal delay={200}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[['phone', 'Call a recruiter', '678-207-0710'], ['clock', 'Same-day callback', 'Mon–Sat, 7am–9pm ET'], ['shield-check', 'Your info is private', 'Never sold or shared']].map(([ic, t, d]) => (
                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 'var(--r-sm)', background: 'var(--navy)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon name={ic} size={20} color="var(--gold)" /></div>
                  <div><div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--navy)' }}>{t}</div><div className="ft-small">{d}</div></div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal delay={120}>
          <div style={{ background: '#fff', borderRadius: 'var(--r-md)', padding: 32, boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)' }}>
            {!sent ? (
              <form onSubmit={e => { e.preventDefault(); setSent(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }} className="ft-form-grid">
                  <Group label="First Name"><input style={field} required placeholder="First" /></Group>
                  <Group label="Last Name"><input style={field} required placeholder="Last" /></Group>
                  <Group label="Phone"><input style={field} type="tel" required placeholder="(000) 000-0000" /></Group>
                  <Group label="Email"><input style={field} type="email" required placeholder="you@email.com" /></Group>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }} className="ft-form-grid">
                  <Group label="CDL Class"><select style={{ ...field, appearance: 'auto' }}>{['CDL-A', 'CDL-B', 'No CDL Yet'].map(o => <option key={o}>{o}</option>)}</select></Group>
                  <Group label="Years Experience"><select style={{ ...field, appearance: 'auto' }}>{['Less than 1', '1–2 years', '3–5 years', '5+ years'].map(o => <option key={o}>{o}</option>)}</select></Group>
                </div>
                <div style={{ marginBottom: 14 }}>
                  <Group label="Equipment Preference"><select style={{ ...field, appearance: 'auto' }}>{['Dry Van', 'Refrigerated', 'Flatbed / Open Deck', 'Dedicated', 'No Preference'].map(o => <option key={o}>{o}</option>)}</select></Group>
                </div>
                <div style={{ marginBottom: 20 }}>
                  <Group label="Anything else? (optional)"><textarea style={{ ...field, resize: 'vertical', minHeight: 80 }} placeholder="Endorsements, availability, questions…" /></Group>
                </div>
                <Button variant="primary" big full type="submit" icon="arrow-right">Submit Application</Button>
              </form>
            ) : (
              <div style={{ textAlign: 'center', padding: '32px 0' }}>
                <div style={{ width: 68, height: 68, borderRadius: '50%', background: 'rgba(16,122,80,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}><Icon name="check" size={34} color="#107A50" /></div>
                <h3 className="ft-h3" style={{ marginBottom: 10 }}>Application received.</h3>
                <p className="ft-body" style={{ fontSize: 15.5, marginBottom: 24 }}>Thanks for your interest in driving for Freedom Trans. A recruiter will call you the same business day.</p>
                <Button variant="secondary" onClick={() => setSent(false)}>Submit Another</Button>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
function DriverApplicationPage() {
  return (
    <>
      <PageBanner eyebrow="Drivers · Application" title="Apply To Drive."
        sub="A short application and a same-day callback. Let's see if Freedom is the right fit for your next mile."
        img={IMG.driver} crumbs={[['Home', LINKS.home], ['Drivers', LINKS.drivers], ['Application', null]]} />
      <DriverApplication />
    </>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(
  <><MegaHeader active="drivers" /><DriverApplicationPage /><SiteFooter /><QuoteHost /></>
);
