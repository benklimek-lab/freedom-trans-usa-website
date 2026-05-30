/* footer.jsx — shared SiteFooter (base-aware links) + newsletter + social */
const SOCIAL_PATHS = {
  linkedin: 'M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.05c.53-1 1.83-2.2 3.77-2.2 4.03 0 4.78 2.65 4.78 6.1V24h-4v-7.1c0-1.7-.03-3.9-2.38-3.9-2.38 0-2.75 1.86-2.75 3.78V24h-4V8z',
  facebook: 'M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11.01 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.88v2.26h3.32l-.53 3.49h-2.79V24C19.61 23.08 24 18.09 24 12.07z',
  instagram: 'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23a3.7 3.7 0 01-.9 1.38 3.7 3.7 0 01-1.38.9c-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.31-1.46.72-2.13 1.38C1.35 2.68.94 3.35.63 4.14.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13.67.66 1.34 1.07 2.13 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.79-.31 1.46-.72 2.13-1.38.66-.67 1.07-1.34 1.38-2.13.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 00-1.38-2.13A5.9 5.9 0 0019.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1018.16 12 6.16 6.16 0 0012 5.84zM12 16a4 4 0 114-4 4 4 0 01-4 4zm6.41-10.85a1.44 1.44 0 11-1.44-1.44 1.44 1.44 0 011.44 1.44z',
  youtube: 'M23.5 6.2a3.02 3.02 0 00-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 00.5 6.2 31.5 31.5 0 000 12a31.5 31.5 0 00.5 5.8 3.02 3.02 0 002.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 002.12-2.14A31.5 31.5 0 0024 12a31.5 31.5 0 00-.5-5.8zM9.55 15.57V8.43L15.82 12z',
};
function Social({ name, size = 17 }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true"><path d={SOCIAL_PATHS[name]} /></svg>;
}

function NewsletterForm() {
  const [done, setDone] = useState(false);
  if (done) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--gold)', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 15 }}>
        <Icon name="check" size={18} color="var(--gold)" />You're on board. Thanks for subscribing.
      </div>
    );
  }
  return (
    <form onSubmit={e => { e.preventDefault(); setDone(true); }} style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      <input type="email" required placeholder="Work email" style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: '#fff', width: 280, maxWidth: '100%', padding: '14px 16px', borderRadius: 'var(--r-sm)', outline: 'none', background: 'var(--navy-700)', border: '1px solid rgba(255,255,255,.16)' }} />
      <Button variant="primary" type="submit" icon="arrow-right">Subscribe</Button>
    </form>
  );
}

function SiteFooter() {
  const B = window.__BASE || '';
  const L = p => B + p;
  const cols = [
    ['Shippers', [['What We Ship', L(LINKS.shippers)], ['How We Ship', L(LINKS.shippers)], ['Request A Quote', L(LINKS.quote)], ['Technology', L(LINKS.technology)]]],
    ['Company', [['About Us', L(LINKS.about)], ['History', L(LINKS.history)], ['Core Values', L(LINKS.coreValues)], ['Technology', L(LINKS.technology)], ['News', L(LINKS.news)]]],
    ['Connect', [['Carriers', L(LINKS.carriers)], ['Drive For Us', L(LINKS.drivers)], ['Careers', L(LINKS.careers)], ['Contact', L(LINKS.contact)]]],
  ];
  const social = ['linkedin', 'facebook', 'instagram', 'youtube'];
  return (
    <footer style={{ background: 'var(--navy-900)', color: '#fff' }}>
      <div style={{ maxWidth: 'var(--maxw)', margin: '0 auto', padding: '0 var(--gutter)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 28, flexWrap: 'wrap', padding: '40px 0', borderBottom: '1px solid rgba(255,255,255,.10)' }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, color: '#fff', margin: '0 0 6px' }}>Jump On Board.</h3>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--fg-invert-2)', margin: 0 }}>Capacity updates, freight insights, and company news — straight to your inbox.</p>
          </div>
          <NewsletterForm />
        </div>
      </div>
      <div style={{ maxWidth: 'var(--maxw)', margin: '0 auto', padding: '56px var(--gutter) 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.7fr 1fr 1fr 1fr', gap: 40 }} className="ft-foot-grid">
          <div>
            <img src={L('assets/freedom-logo-2026-white.png')} alt="Freedom Trans USA" style={{ height: 50, marginBottom: 22 }} />
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 14.5, lineHeight: 1.7, color: 'var(--fg-invert-2)', maxWidth: 290, margin: '0 0 22px' }}>
              Asset-based 3PL transportation and logistics, delivering certainty for shippers across the U.S., Mexico, and Canada.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9, marginBottom: 22 }}>
              <span style={{ display: 'flex', gap: 9, alignItems: 'center', fontSize: 14, color: 'var(--fg-invert-2)' }}><Icon name="map-pin" size={16} color="var(--gold)" />905 Grove Street, Gainesville, GA 30501</span>
              <a href="tel:6782070710" style={{ display: 'flex', gap: 9, alignItems: 'center', color: '#fff', textDecoration: 'none', fontFamily: 'var(--font-stat)', fontWeight: 700, fontSize: 18 }}><Icon name="phone" size={16} color="var(--gold)" />678-207-0710</a>
              <a href="mailto:dispatch@freedomtransusa.com" style={{ display: 'flex', gap: 9, alignItems: 'center', fontSize: 14, color: 'var(--fg-invert-2)', textDecoration: 'none' }}><Icon name="mail" size={16} color="var(--gold)" />dispatch@freedomtransusa.com</a>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              {social.map(s => (
                <a key={s} href="#" aria-label={s} style={{ width: 38, height: 38, borderRadius: 'var(--r-sm)', background: 'var(--navy-700)', border: '1px solid rgba(255,255,255,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background var(--dur)', color: '#fff' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--red)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'var(--navy-700)'}>
                  <Social name={s} />
                </a>
              ))}
            </div>
          </div>
          {cols.map(([h, links]) => (
            <div key={h}>
              <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--gold)', margin: '0 0 18px' }}>{h}</h4>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 11 }}>
                {links.map(([l, href]) => (
                  <li key={l}><a href={href} style={{ fontFamily: 'var(--font-body)', fontSize: 14.5, color: 'var(--fg-invert-2)', textDecoration: 'none' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--fg-invert-2)'}>{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 36, flexWrap: 'wrap', marginTop: 56, paddingTop: 28, paddingBottom: 28, borderTop: '1px solid rgba(255,255,255,.10)' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 12, textTransform: 'uppercase', letterSpacing: '.1em', color: 'var(--fg-invert-2)' }}>Certified &amp; Partnered</span>
          <img src={IMG.mcleod} alt="McLeod Software" style={{ height: 26, opacity: .85 }} />
          <img src={IMG.smartway} alt="EPA SmartWay" style={{ height: 30, opacity: .85 }} />
          <img src={IMG.tia} alt="TIA" style={{ height: 30, opacity: .85 }} />
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 24, flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'var(--font-stat)', fontWeight: 700, fontSize: 15, color: 'rgba(255,255,255,.7)', letterSpacing: '.04em' }}>USDOT 0000000</span>
            <span style={{ fontFamily: 'var(--font-stat)', fontWeight: 700, fontSize: 15, color: 'rgba(255,255,255,.7)', letterSpacing: '.04em' }}>MC 000000</span>
          </div>
        </div>
        <div style={{ padding: '20px 0 34px', borderTop: '1px solid rgba(255,255,255,.10)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <span style={{ fontSize: 13, color: 'var(--fg-invert-2)' }}>© 2026 Freedom Trans USA · <a href="#" style={{ color: 'var(--fg-invert-2)' }}>Privacy Policy</a></span>
          <span style={{ fontSize: 13, color: 'var(--gold)', fontFamily: 'var(--font-display)', fontWeight: 600, letterSpacing: '.04em' }}>On time, every time.</span>
        </div>
      </div>
    </footer>
  );
}
Object.assign(window, { SiteFooter, NewsletterForm, Social });
