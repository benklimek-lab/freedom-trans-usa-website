/* quote.jsx — interactive Request A Quote modal (multi-step, fake-submit) */
function QuoteModal({ open, onClose }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ service: '', lanes: '', company: '', email: '' });
  useEffect(() => { if (open) { setStep(0); setData({ service: '', lanes: '', company: '', email: '' }); } }, [open]);
  if (!open) return null;

  const services = ['Full Truckload', 'LTL', 'Refrigerated', 'Flatbed', 'Expedited', 'Dedicated'];
  const field = {
    width: '100%', fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--navy)',
    padding: '14px 16px', border: '1px solid var(--line-strong)', borderRadius: 'var(--r-sm)',
    outline: 'none', boxSizing: 'border-box', background: '#fff',
  };
  const label = { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13.5, color: 'var(--navy)', display: 'block', marginBottom: 8 };

  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(8,23,41,.62)',
      backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
      animation: 'ftFade 200ms var(--ease)',
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: '#fff', borderRadius: 'var(--r-md)', width: 'min(560px,100%)',
        boxShadow: 'var(--shadow-navy)', overflow: 'hidden',
      }}>
        <div style={{ background: 'var(--navy)', padding: '24px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div className="ft-eyebrow" style={{ color: 'var(--gold)' }}>Request A Quote</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 21, color: '#fff', margin: '8px 0 0' }}>
              {step < 3 ? "Let's move your freight." : 'Request received.'}
            </h3>
          </div>
          <button onClick={onClose} style={{ background: 'rgba(255,255,255,.12)', border: 'none', borderRadius: 'var(--r-sm)', width: 36, height: 36, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="x" size={18} color="#fff" />
          </button>
        </div>

        {step < 3 && (
          <div style={{ display: 'flex', gap: 6, padding: '18px 30px 0' }}>
            {[0, 1, 2].map(i => (
              <div key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: i <= step ? 'var(--red)' : 'var(--line)', transition: 'background var(--dur)' }} />
            ))}
          </div>
        )}

        <div style={{ padding: '26px 30px 30px' }}>
          {step === 0 && (
            <div>
              <label style={label}>What do you need to move?</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 24 }}>
                {services.map(s => (
                  <button key={s} onClick={() => setData({ ...data, service: s })} style={{
                    padding: '14px', borderRadius: 'var(--r-sm)', cursor: 'pointer',
                    fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14.5,
                    border: '1.5px solid ' + (data.service === s ? 'var(--red)' : 'var(--line-strong)'),
                    background: data.service === s ? 'rgba(185,28,28,.05)' : '#fff',
                    color: data.service === s ? 'var(--red)' : 'var(--navy)', transition: 'all var(--dur)',
                  }}>{s}</button>
                ))}
              </div>
              <Button variant="primary" big full icon="arrow-right" onClick={() => data.service && setStep(1)}>Continue</Button>
            </div>
          )}
          {step === 1 && (
            <div>
              <label style={label}>Origin &amp; destination lanes</label>
              <input style={{ ...field, marginBottom: 20 }} placeholder="e.g. Atlanta, GA → Dallas, TX" value={data.lanes} onChange={e => setData({ ...data, lanes: e.target.value })} />
              <div style={{ display: 'flex', gap: 12 }}>
                <Button variant="secondary" onClick={() => setStep(0)}>Back</Button>
                <Button variant="primary" full icon="arrow-right" onClick={() => setStep(2)}>Continue</Button>
              </div>
            </div>
          )}
          {step === 2 && (
            <div>
              <label style={label}>Company</label>
              <input style={{ ...field, marginBottom: 16 }} placeholder="Company name" value={data.company} onChange={e => setData({ ...data, company: e.target.value })} />
              <label style={label}>Work email</label>
              <input style={{ ...field, marginBottom: 22 }} placeholder="you@company.com" value={data.email} onChange={e => setData({ ...data, email: e.target.value })} />
              <div style={{ display: 'flex', gap: 12 }}>
                <Button variant="secondary" onClick={() => setStep(1)}>Back</Button>
                <Button variant="primary" full icon="check" onClick={() => setStep(3)}>Submit Request</Button>
              </div>
            </div>
          )}
          {step === 3 && (
            <div style={{ textAlign: 'center', padding: '10px 0' }}>
              <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(16,122,80,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                <Icon name="check" size={32} color="#107A50" />
              </div>
              <p className="ft-body" style={{ fontSize: 16, marginBottom: 8 }}>
                Thank you{data.company ? ', ' + data.company : ''}. Our team will respond within one business hour.
              </p>
              <p className="ft-small" style={{ marginBottom: 24 }}>A dedicated dispatcher is reviewing your {data.service || 'freight'} request.</p>
              <Button variant="primary" full onClick={onClose}>Done</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
window.QuoteModal = QuoteModal;

/* QuoteHost — listens for the global 'ft-open-quote' event (fired by openQuote()) */
function QuoteHost() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const h = () => setOpen(true);
    window.addEventListener('ft-open-quote', h);
    return () => window.removeEventListener('ft-open-quote', h);
  }, []);
  return <QuoteModal open={open} onClose={() => setOpen(false)} />;
}
window.QuoteHost = QuoteHost;
