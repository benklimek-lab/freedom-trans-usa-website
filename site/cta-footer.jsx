/* cta-footer.jsx — Final CTA banner with inline quote form (homepage) */
function FinalCTA() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ company: '', contact: '', origin: '', destination: '', freight: 'Full Truckload (FTL)', message: '' });
  const set = k => e => setForm({ ...form, [k]: e.target.value });

  const field = {
    width: '100%', fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--navy)',
    padding: '13px 14px', border: '1px solid var(--line-strong)', borderRadius: 'var(--r-sm)',
    outline: 'none', boxSizing: 'border-box', background: '#fff',
  };
  const lbl = { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 12.5, letterSpacing: '.04em', color: 'var(--navy)', display: 'block', marginBottom: 7 };

  return (
    <div style={{ position: 'relative', overflow: 'hidden' }} id="quote">
      <div style={{ position: 'absolute', inset: 0 }}>
        <img src={IMG.cta} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(8,23,41,.96) 0%, rgba(8,23,41,.82) 50%, rgba(8,23,41,.62) 100%)' }} />
      </div>
      <div style={{ position: 'relative', maxWidth: 'var(--maxw)', margin: '0 auto', padding: 'clamp(72px,9vw,120px) var(--gutter)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }} className="ft-grid-2">
          <div>
            <Reveal><div style={{ width: 44, height: 3, background: 'var(--gold)', marginBottom: 26 }} /></Reveal>
            <Reveal delay={70}><h2 className="ft-h1" style={{ color: '#fff', marginBottom: 18 }}>Move Your Freight With Confidence.</h2></Reveal>
            <Reveal delay={140}>
              <p className="ft-body-lg" style={{ color: 'var(--fg-invert-2)', marginBottom: 30, maxWidth: 460 }}>
                Tell us about your lanes. A dedicated dispatcher responds within one
                business hour — no call centers, no runaround.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <a href="tel:6782070710" style={{ display: 'flex', alignItems: 'center', gap: 12, color: '#fff', textDecoration: 'none' }}>
                  <Icon name="phone" size={20} color="var(--gold)" />
                  <span style={{ fontFamily: 'var(--font-stat)', fontWeight: 700, fontSize: 24, letterSpacing: '.02em' }}>678-207-0710</span>
                </a>
                <span style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--fg-invert-2)', fontSize: 15 }}>
                  <Icon name="map-pin" size={18} color="var(--gold)" />905 Grove Street, Gainesville, GA 30501
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div style={{ background: '#fff', borderRadius: 'var(--r-md)', padding: 30, boxShadow: 'var(--shadow-navy)' }}>
              {!sent ? (
                <form onSubmit={e => { e.preventDefault(); setSent(true); }}>
                  <div className="ft-eyebrow" style={{ marginBottom: 18 }}>Request A Quote</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }} className="ft-form-grid">
                    <div><label style={lbl}>Company</label><input style={field} placeholder="Company name" value={form.company} onChange={set('company')} required /></div>
                    <div><label style={lbl}>Contact</label><input style={field} placeholder="Name / email" value={form.contact} onChange={set('contact')} required /></div>
                    <div><label style={lbl}>Origin</label><input style={field} placeholder="City, ST" value={form.origin} onChange={set('origin')} required /></div>
                    <div><label style={lbl}>Destination</label><input style={field} placeholder="City, ST" value={form.destination} onChange={set('destination')} required /></div>
                  </div>
                  <div style={{ marginBottom: 14 }}>
                    <label style={lbl}>Freight Type</label>
                    <select style={{ ...field, appearance: 'auto' }} value={form.freight} onChange={set('freight')}>
                      {['Full Truckload (FTL)', 'Less-Than-Truckload (LTL)', 'Refrigerated / Reefer', 'Flatbed & Open Deck', 'Expedited', 'Dedicated Fleet', 'Power Only', 'Port Drayage'].map(o => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <div style={{ marginBottom: 20 }}>
                    <label style={lbl}>Message <span style={{ color: 'var(--steel)', fontWeight: 400 }}>(optional)</span></label>
                    <textarea style={{ ...field, resize: 'vertical', minHeight: 72 }} placeholder="Lanes, volume, timing…" value={form.message} onChange={set('message')} />
                  </div>
                  <Button variant="primary" big full type="submit" icon="arrow-right">Request A Quote</Button>
                </form>
              ) : (
                <div style={{ textAlign: 'center', padding: '24px 0' }}>
                  <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(16,122,80,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                    <Icon name="check" size={32} color="#107A50" />
                  </div>
                  <h3 className="ft-h3" style={{ marginBottom: 8 }}>Request received.</h3>
                  <p className="ft-body" style={{ fontSize: 15, marginBottom: 22 }}>
                    Thank you{form.company ? ', ' + form.company : ''}. A dedicated dispatcher will respond within one business hour.
                  </p>
                  <Button variant="secondary" onClick={() => { setSent(false); setForm({ company: '', contact: '', origin: '', destination: '', freight: 'Full Truckload (FTL)', message: '' }); }}>Submit Another</Button>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
window.FinalCTA = FinalCTA;
