/* process-fleet.jsx — How We Work (process) + Fleet showcase */
function Process() {
  const steps = [
    ['01', 'phone', 'Request', 'Tell us your lanes, freight type, and timing. Get a clear, competitive quote — fast.'],
    ['02', 'clipboard-check', 'Plan', 'We match your freight to the right equipment and capacity, with a dedicated point of contact.'],
    ['03', 'truck', 'Move', 'Your shipment is dispatched and tracked in real time, with 24/7 communication.'],
    ['04', 'badge-check', 'Deliver', 'On-time delivery, confirmed and documented. Accountability on every single load.'],
  ];
  return (
    <Section bg="navy" id="process">
      <Head eyebrow="How We Work" title="A Disciplined Process, Every Load." invert
        lead="No handoffs, no surprises. From first quote to final delivery, your freight has one accountable owner." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 0, position: 'relative' }} className="ft-grid-4 ft-process">
        {steps.map(([num, ic, t, d], i) => (
          <Reveal key={num} delay={i * 90}>
            <div style={{ padding: '0 26px', position: 'relative' }} className="ft-process-step">
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 22 }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 'var(--r-sm)', background: 'var(--navy-700)',
                  border: '1px solid rgba(255,255,255,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <Icon name={ic} size={26} color="var(--gold)" />
                </div>
                <span style={{ fontFamily: 'var(--font-stat)', fontWeight: 700, fontSize: 44, color: 'rgba(255,255,255,.16)', lineHeight: 1 }}>{num}</span>
              </div>
              <h3 className="ft-h3" style={{ color: '#fff', marginBottom: 9 }}>{t}</h3>
              <p className="ft-body" style={{ color: 'var(--fg-invert-2)', fontSize: 15 }}>{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Fleet() {
  const specs = [
    ['Tractors', 'Late-model, telematics-equipped'],
    ['Reefer Units', 'Multi-temp, continuously monitored'],
    ['Flatbed / Open Deck', 'Step Deck · Conestoga · RGN'],
    ['Coverage', '48 contiguous states'],
  ];
  return (
    <Section bg="white" id="fleet">
      <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 1fr', gap: 56, alignItems: 'center' }} className="ft-grid-2">
        <Reveal style={{ position: 'relative', borderRadius: 'var(--r-sm)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', height: 440 }}>
          <img src={IMG.fleet} alt="Freedom Trans fleet at dawn" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', left: 0, bottom: 0, background: 'var(--navy)', color: '#fff', padding: '18px 24px', borderTopRightRadius: 'var(--r-sm)' }}>
            <div className="ft-stat" style={{ color: '#fff', fontSize: 38 }}>100%</div>
            <div className="ft-stat-label" style={{ color: 'var(--fg-invert-2)', marginTop: 4 }}>Asset-Based Fleet</div>
          </div>
        </Reveal>
        <div>
          <Reveal><Eyebrow>The Fleet</Eyebrow></Reveal>
          <Reveal delay={70}><h2 className="ft-h2" style={{ marginTop: 18, marginBottom: 16 }}>Owned Assets. Controlled Outcomes.</h2></Reveal>
          <Reveal delay={140}>
            <p className="ft-body-lg" style={{ marginBottom: 30 }}>
              Because we own and maintain our equipment, we control the variables that
              put your freight at risk — capacity, condition, and on-time performance.
            </p>
          </Reveal>
          <Reveal delay={210}>
            <div style={{ borderTop: '1px solid var(--border)' }}>
              {specs.map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15.5, color: 'var(--navy)' }}>{k}</span>
                  <span className="ft-body" style={{ fontSize: 15, textAlign: 'right' }}>{v}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
Object.assign(window, { Process, Fleet });
