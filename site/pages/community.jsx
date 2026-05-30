/* pages/community.jsx */
window.__BASE = '';
function CommunityPage() {
  return (
    <>
      <PageBanner eyebrow="About Us · Community" title="Freedom Gives Back."
        sub="We are proud to be rooted in Gainesville, Georgia — and committed to strengthening the communities our trucks roll through every day."
        img={IMG.warehouse} crumbs={[['Home', LINKS.home], ['About Us', LINKS.about], ['Community', null]]} />
      <FeatureCards eyebrow="Freedom Gives" title="Where We Invest." align="center"
        items={[
          ['graduation-cap', 'Driver Scholarships', 'Supporting CDL training and the next generation of professional drivers in our region.'],
          ['heart-handshake', 'Local Food Banks', 'Donating capacity and dollars to keep shelves stocked across North Georgia.'],
          ['shield', 'First Responders', 'Backing the police, fire, and EMS teams who keep our roads and communities safe.'],
          ['hand-heart', 'Disaster Relief', 'Moving critical supplies when communities need them most, at no cost.'],
        ]} cols={2} bg="white" />
      <StatRow stats={[['$250K+', 'Donated Annually'], ['1,200+', 'Volunteer Hours'], ['20+', 'Local Partners']]} />
      <SplitImage eyebrow="Our Commitment"
        title="More Than A Logistics Company."
        body={['We believe a strong company has a responsibility to the people and places that make it possible. Giving back is part of how we do business — not an afterthought.']}
        img={IMG.driver} ctaLabel="Join Our Team" ctaHref={LINKS.careers} />
      <CTABand title="Grow With A Company That Cares." img={IMG.fleet} primaryLabel="Request A Quote" />
    </>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(
  <><MegaHeader active="about" /><CommunityPage /><SiteFooter /><QuoteHost /></>
);
