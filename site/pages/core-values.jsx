/* pages/core-values.jsx */
window.__BASE = '';
function CoreValuesPage() {
  return (
    <>
      <PageBanner eyebrow="About Us · Core Values" title="What We Stand For."
        sub="Our values are not a poster on the wall — they are how we dispatch, how we hire, and how we treat every customer and driver."
        img={IMG.driver} crumbs={[['Home', LINKS.home], ['About Us', LINKS.about], ['Core Values', null]]} />
      <FeatureCards eyebrow="Core Values" title="The Standards Behind Every Mile." align="center"
        items={[
          ['shield-check', 'Integrity', 'We do what we say. When we make a promise, we deliver — and when something changes, you hear it from us first.'],
          ['target', 'Reliability', 'On time, every time is the baseline, not the goal. Consistency is what earns the next load.'],
          ['heart-handshake', 'Service', 'We are obsessed with making freight easy for our customers. Real people, real answers, around the clock.'],
          ['users', 'Team', 'We win as a team. Drivers, dispatch, and account management share one scoreboard.'],
          ['gauge', 'Safety', 'We protect our drivers, the motoring public, and our customers reputation on every trip.'],
          ['trending-up', 'Excellence', 'We measure, we improve, and we hold ourselves accountable to a higher standard.'],
        ]} cols={3} bg="white" />
      <SplitImage eyebrow="Why It Matters" reverse
        title="Values You Can Feel On Every Load."
        body={['Enterprise shippers do not just buy capacity — they buy trust. Our values give our team a clear standard to make the right call when it counts, even when no one is watching.',
          'That is how a carrier earns a reputation it can be proud of, and how it keeps it.']}
        img={IMG.warehouse} ctaLabel="Careers At Freedom" ctaHref={LINKS.careers} />
      <CTABand title="Partner With A Carrier That Lives Its Values." />
    </>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(
  <><MegaHeader active="about" /><CoreValuesPage /><SiteFooter /><QuoteHost /></>
);
