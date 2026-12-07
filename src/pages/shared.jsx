import { Link } from 'react-router-dom';
import { px } from '../data/site.js';

const ico = (d) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#c27211" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: d }} />
);

export const WHY = [
  [ico('<path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/>'), 'Free 3D designs', 'See your home in 3D before a single panel is cut, and change it until it feels right.'],
  [ico('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>'), 'No hidden costs', 'An itemised quote listing materials, hardware and labour, so the price you agree is the price you pay.'],
  [ico('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5z"/>'), 'One team, end to end', 'Design, carpentry, electrical, painting and false ceiling handled by our own supervised crew.'],
  [ico('<path d="M12 2l3 6 6 .9-4.5 4.4 1 6.2L12 16.6 6.5 19.5l1-6.2L3 8.9 9 8z"/>'), 'Service after handover', 'A dedicated contact for alignment, hinge and fitting adjustments after you move in.'],
];

export const FLOW = [
  ['Site visit & measurement', 'Designer visits and measures every room.'],
  ['Book your project', 'Pay a 10% booking amount.'],
  ['Finalise 3D design', 'Lock designs and materials; 40% to start production.'],
  ['Production', 'Units are manufactured to your exact measurements.'],
  ['Installation', 'Our crew installs; 45% on delivery of material.'],
  ['Handover', 'Final check together; balance 5% on handover.'],
];

export const SESSION = [
  ['Meet your designer', 'Share your floor plan, family needs and the style you like.'],
  ['See materials up close', 'Touch and compare laminates, finishes and hardware.'],
  ['Get free 3D designs', 'Walk through your future home before work begins.'],
  ['Receive your quote', 'An itemised quote with no hidden charges.'],
];

export const HOME_FAQS = [
  ['How do I get started?', 'Book a free design session using the estimate form or WhatsApp. Our designer will visit, measure and understand your requirements.'],
  ['How long does a complete home interior take?', 'Most 2–3 BHK homes are completed in 45–60 days after the design is finalised, depending on scope and site readiness.'],
  ['Do you follow Vastu?', 'Yes. We plan kitchen placement, pooja units and storage keeping your Vastu preferences in mind.'],
  ['Can I customise sizes, colours and finishes?', 'Everything is made to measure. Choose from laminates, acrylic, PU, veneer and a range of hardware options.'],
  ['Do you take renovation projects?', 'Yes — from a single kitchen makeover to a full home refresh, including false ceiling, painting and electrical work.'],
  ['What happens if something needs fixing after handover?', 'Contact us and our service team will schedule a visit for adjustments and repairs.'],
];

export function Flow() {
  return (
    <ol className="flow in">
      {FLOW.map(([t, d], i) => <li key={t} style={{ '--d': `${i * 0.15}s` }}><b>{t}</b><span>{d}</span></li>)}
    </ol>
  );
}

export function CatCard({ c, i = 0 }) {
  return (
    <Link to={`/design-gallery/${c.slug}`} className="ccard rv" style={{ '--d': `${(i % 4) * 0.06}s` }}>
      <div className="cimg"><img src={px(c.hero, 600, 450)} alt={c.photos[0][1]} loading="lazy" /></div>
      <div><h3>{c.name}</h3><p>{c.tagline}</p><span className="more">View designs →</span></div>
    </Link>
  );
}

export function GuideCard({ g }) {
  return (
    <Link to={`/guides/${g.slug}`} className="art rv">
      <img src={px(g.img, 640, 400)} alt="" loading="lazy" />
      <div><span className="tag">{g.tag} · {g.read} read</span><h3>{g.title}</h3><p>{g.summary}</p><span className="more">Read guide →</span></div>
    </Link>
  );
}
