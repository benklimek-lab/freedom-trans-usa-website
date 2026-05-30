/* pages/about.jsx — Who We Are */
window.__BASE = '';
function AboutPage() {
  return (
    <>
      <PageBanner eyebrow="About Us" title="A National Carrier Built On Certainty."
        sub="Freedom Trans USA is an asset-based 3PL delivering reliable, accountable transportation for shippers who cannot afford delays."
        img={IMG.fleet} crumbs={[['Home', LINKS.home], ['About Us', null]]} />

      <SplitImage eyebrow="Who We Are" reverse
        title="On Time, Every Time — By Design."
        body={[
          'Freedom Trans USA moves freight for the companies that keep America stocked, fed, and running. We pair an owned, well-maintained fleet with a vetted carrier network so you get capacity when you need it and accountability on every load.',
          'We are big enough to scale with your supply chain and focused enough that you are never just a load number. One team. One point of contact. One standard: delivered with confidence.',
        ]}
        points={['Asset-based fleet plus brokerage capacity', 'Single point of accountability per account', 'Coverage across the U.S., Mexico, and Canada']}
        img={IMG.wing} emblem ctaLabel="Speak With Our Team" ctaHref={LINKS.contact} />

      <StatRow eyebrow="By The Numbers" title="Experience You Can Route With Confidence."
        stats={[['100+', 'Years Combined Experience'], ['250M+', 'Fleet Miles Driven'], ['99.4%', 'On-Time Delivery'], ['48', 'States Served']]} />

      <FeatureCards eyebrow="What Sets Us Apart" title="The Freedom Difference." align="center"
        items={[
          ['shield-check', 'Accountability', 'One owner of your freight from pickup to delivery — no handoffs, no excuses.'],
          ['radar', 'Visibility', 'Live tracking and proactive communication so you always know where things stand.'],
          ['truck', 'Capacity', 'Owned assets plus a trusted network give you room to scale in every lane.'],
          ['headset', '24/7 Service', 'Real dispatchers, around the clock — never an answering service.'],
          ['gauge', 'Safety', 'A disciplined compliance culture built to protect your reputation.'],
          ['users', 'People First', 'Family-minded, team-focused, and obsessed with doing right by customers and drivers.'],
        ]} cols={3} bg="alt" />

      <Prose eyebrow="Explore" title="Get To Know Freedom Trans."
        paras={["Learn where we came from, what we stand for, and how we invest in the communities we serve."]} />
      <RelatedGrid title="More About Us"
        entries={{ 'History': LINKS.history, 'Core Values': LINKS.coreValues, 'Community': LINKS.community, 'Careers': LINKS.careers }}
        icons={{ 'History': 'milestone', 'Core Values': 'heart-handshake', 'Community': 'hand-heart', 'Careers': 'briefcase' }} bg="white" />

      <CTABand title="Your Freight Deserves A Reliable Partner."
        sub="Let's talk about your lanes, your timing, and what certainty looks like for your supply chain." />
    </>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(
  <><MegaHeader active="about" /><AboutPage /><SiteFooter /><QuoteHost /></>
);
