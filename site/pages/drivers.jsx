/* pages/drivers.jsx */
window.__BASE = '';
function DriversPage() {
  const pay = [['$1.10', 'Per Mile, To Start'], ['$1,300+', 'Average Weekly'], ['Home', 'Weekly Home Time'], ['$5K', 'Sign-On Bonus']];
  return (
    <>
      <PageBanner eyebrow="Drivers" title="Drive For Freedom Trans USA."
        sub="Newer trucks, real respect, and a dispatch team that has your back on every mile. Family-owned and driver-focused."
        img={IMG.driver} crumbs={[['Home', LINKS.home], ['Drivers', null]]} />

      <StatRow eyebrow="Pay & Home Time" title="Rewarding The Miles You Run."
        stats={pay} />

      <FeatureCards eyebrow="The Freedom Difference" title="Why Drivers Stay." align="center"
        items={[
          ['truck', 'Late-Model Equipment', 'Assigned, well-maintained trucks with the tech and comfort to make long days easier.'],
          ['calendar-check', 'Predictable Home Time', 'Consistent schedules and weekly home time — we respect your life off the road.'],
          ['headset', '24/7 Driver Support', 'Real dispatchers who answer the phone and solve problems, any hour.'],
          ['heart-handshake', 'Family Culture', 'You are a name, not a truck number. Leadership knows our drivers.'],
          ['shield-check', 'Safety First', 'A safety culture that protects you — not one that just writes you up.'],
          ['gift', 'Full Benefits', 'Health, dental, vision, paid time off, and 401(k) with match.'],
        ]} cols={3} bg="white" />

      <SplitImage eyebrow="Requirements" reverse bg="alt"
        title="What You'll Need To Roll With Us."
        body={['We keep it straightforward. If you run safe and show up, we will keep you loaded and paid.']}
        points={['Valid CDL-A', '12+ months verifiable OTR experience', 'Clean MVR and DOT record', 'Pass DOT physical and drug screen']}
        img={IMG.fleet} ctaLabel="Start Your Application" ctaHref={LINKS.driverApp} />

      <BrandBanner title="Drive With Pride." body="Newer trucks, real respect, and a team that has your back on every mile. This is what driving for Freedom feels like." />

      <CTABand title="Your Next Mile Starts Here."
        sub="Apply in minutes. A recruiter will reach out the same day."
        img={IMG.highway} primaryLabel="Apply To Drive" primaryHref={LINKS.driverApp} secondaryLabel="Talk To A Recruiter" secondaryHref={LINKS.contact} />
    </>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(
  <><MegaHeader active="drivers" /><DriversPage /><SiteFooter /><QuoteHost /></>
);
