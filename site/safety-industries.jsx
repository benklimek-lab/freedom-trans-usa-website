/* safety-industries.jsx — Safety & Compliance (navy) + Industries grid */
function Safety() {
  const items = [
    ['badge-check', 'Driver Standards', 'Rigorous screening, ongoing training, and performance accountability for every driver.'],
    ['wrench', 'Fleet Maintenance', 'Late-model equipment on a disciplined preventive-maintenance program.'],
    ['shield-check', 'Safety Programs', 'Proactive safety culture, telematics monitoring, and continuous coaching.'],
    ['gauge', 'Regulatory Compliance', 'Full FMCSA, DOT, and SmartWay compliance — audited and documented.'],
  ];
  return (
    <Section bg="navy" id="safety">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }} className="ft-grid-2">
        <div>
          <Reveal><Eyebrow invert>Safety &amp; Compliance</Eyebrow></Reveal>
          <Reveal delay={70}>
            <h2 className="ft-h2" style={{ color: '#fff', marginTop: 18, marginBottom: 18 }}>
              Enterprise-Grade Safety, By Design.
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="ft-body-lg" style={{ color: 'var(--fg-invert-2)', marginBottom: 30 }}>
              Large shippers demand a carrier they can trust with their reputation.
              Our safety and compliance programs are built to that standard.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 28, flexWrap: 'wrap', marginBottom: 32 }}>
              <div>
                <div className="ft-stat" style={{ color: 'var(--gold)', fontSize: 48 }}>0.0</div>
                <div className="ft-stat-label" style={{ color: 'var(--fg-invert-2)', marginTop: 4 }}>Conditional Ratings</div>
              </div>
              <div style={{ width: 1, height: 56, background: 'rgba(255,255,255,.14)' }} />
              <div>
                <div className="ft-stat" style={{ color: 'var(--gold)', fontSize: 48 }}>A+</div>
                <div className="ft-stat-label" style={{ color: 'var(--fg-invert-2)', marginTop: 4 }}>CSA Safety Standing</div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={260}><Button variant="ghost">View Our Safety Record</Button></Reveal>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
          {items.map(([ic, t, d], i) => (
            <Reveal key={t} delay={i * 80}>
              <div style={{
                background: 'var(--navy-700)', border: '1px solid rgba(255,255,255,.10)',
                borderRadius: 'var(--r-sm)', padding: '24px 22px', height: '100%',
              }}>
                <Icon name={ic} size={26} color="var(--gold)" />
                <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: '#fff', margin: '16px 0 7px' }}>{t}</h4>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, lineHeight: 1.55, color: 'var(--fg-invert-2)', margin: 0 }}>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Industries() {
  const items = [
    ['Food & Beverage', IMG.ind_food], ['Manufacturing', IMG.ind_mfg],
    ['Retail & Distribution', IMG.ind_retail], ['Construction', IMG.ind_const],
    ['Industrial Equipment', IMG.ind_equip], ['Automotive', IMG.ind_auto],
  ];
  return (
    <Section bg="alt" id="industries">
      <Head eyebrow="What We Ship" title="Specialized For The Freight You Move."
        lead="Industry-specific equipment, handling, and service levels — tuned to the demands of the supply chains we run." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 18 }} className="ft-grid-3">
        {items.map(([name, img], i) => (
          <Reveal key={name} delay={(i % 3) * 80}>
            <div className="ft-ind-card" style={{
              position: 'relative', height: 250, borderRadius: 'var(--r-sm)',
              overflow: 'hidden', cursor: 'pointer', boxShadow: 'var(--shadow-md)',
            }}>
              <img src={img} alt={name} className="ft-ind-img" style={{
                width: '100%', height: '100%', objectFit: 'cover',
                transition: 'transform 600ms var(--ease)',
              }} />
              <div style={{ position: 'absolute', inset: 0, background: 'var(--overlay-bottom)' }} />
              <div style={{ position: 'absolute', left: 22, right: 22, bottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 19, color: '#fff', margin: 0 }}>{name}</h3>
                <Icon name="arrow-right" size={18} color="var(--gold)" />
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
Object.assign(window, { Safety, Industries });
