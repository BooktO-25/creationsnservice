import { Link } from 'react-router-dom';
import { px } from '../data/site.js';
import { CATEGORIES } from '../data/gallery.js';
import { GUIDES } from '../data/guides.js';
import { FAQ, CTABand, useTitle } from '../components/ui.jsx';
import PlanBuilder from '../components/PlanBuilder.jsx';
import { CatCard, GuideCard, Flow, WHY, HOME_FAQS } from './shared.jsx';

export default function Home() {
  useTitle(null);
  return (
    <>
      <section className="band">
        <div className="wrap hero">
          <div>
            <div className="script up" style={{ '--d': '0s' }}>Beautiful homes, made with devotion</div>
            <h1 className="up" style={{ '--d': '.12s' }}>Interiors you'll love, delivered without the stress</h1>
            <p className="lede up" style={{ '--d': '.24s' }}>From modular kitchens and wardrobes to pooja units, false ceilings and commercial fit-outs — G Creations &amp; Service designs, builds and installs your complete interior under one roof.</p>
            <ul className="up" style={{ '--d': '.36s' }}><li>Free 3D design</li><li>Transparent, itemised quote</li><li>In-house execution</li><li>After-installation service</li></ul>
            <div className="cta up" style={{ '--d': '.48s' }}><Link className="btn gold" to="/get-estimate">Get free estimate</Link><Link className="btn ghost" to="/design-gallery">Explore designs</Link></div>
          </div>
          <div className="scene">
            <img src={px(3797991, 1200, 1000)} srcSet={`${px(3797991, 720, 600)} 720w, ${px(3797991, 1200, 1000)} 1200w`} sizes="(max-width:980px) 92vw, 52vw" alt="Finished contemporary living room with sofa, TV unit and warm lighting" fetchpriority="high" />
          </div>
        </div>
      </section>

      <section className="band alt">
        <div className="wrap">
          <h2 className="rv">Why homeowners choose us</h2>
          <p className="lede rv">One team from first sketch to final handover, so you never chase a carpenter, painter and electrician separately.</p>
          <div className="why">{WHY.map(([icon, t, d], i) => (
            <div className="tile rv" key={t} style={{ '--d': `${i * 0.08}s` }}>{icon}<h3>{t}</h3><p>{d}</p></div>
          ))}</div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="shead"><div><h2 className="rv">Designs for every corner of your home</h2><p className="lede rv">Browse ideas room by room. Every design is customised to your floor plan, budget and Vastu preferences.</p></div><Link className="btn ghost" to="/design-gallery">View all designs</Link></div>
          <div className="cards">{CATEGORIES.slice(1, 9).map((c, i) => <CatCard key={c.slug} c={c} i={i} />)}</div>
        </div>
      </section>

      <section className="band alt">
        <div className="wrap">
          <h2 className="rv">What we offer</h2>
          <p className="lede rv">From a single kitchen to a complete office floor — one accountable team.</p>
          <div className="offers">
            <Link to="/offerings/home-interiors" className="ocard rv"><img src={px(31737843, 900, 600)} alt="Modern master bedroom" loading="lazy" /><div><span className="kicker">Residential</span><h3>Home Interiors</h3><p>Kitchens, wardrobes, living rooms, bedrooms, pooja units and complete 2BHK–villa interiors.</p><span className="more">Explore home interiors →</span></div></Link>
            <Link to="/offerings/commercial" className="ocard rv" style={{ '--d': '.1s' }}><img src={px(18033178, 900, 600)} alt="Modern office with workstations" loading="lazy" /><div><span className="kicker">Commercial</span><h3>Commercial Spaces</h3><p>Offices, retail stores, showrooms, restaurants, cafés, clinics and salons.</p><span className="more">Explore commercial spaces →</span></div></Link>
          </div>
        </div>
      </section>

      <section className="band" id="plan">
        <div className="wrap">
          <h2 className="rv">Get an instant estimate &amp; send it on WhatsApp</h2>
          <p className="lede rv">Tap your preferences below. We turn them into a ready-to-send WhatsApp message with an indicative budget — just press send and our designer takes it from there.</p>
          <PlanBuilder />
        </div>
      </section>

      <section className="band alt">
        <div className="wrap">
          <div className="shead"><div><h2 className="rv">From design to move-in, in six steps</h2><p className="lede rv">Clear milestones, and you only pay as each stage is completed.</p></div><Link className="btn ghost" to="/how-it-works">How it works</Link></div>
          <Flow />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="shead"><div><h2 className="rv">Design guides</h2><p className="lede rv">Practical reads on layouts, materials and budgets.</p></div><Link className="btn ghost" to="/guides">All guides</Link></div>
          <div className="arts">{GUIDES.slice(0, 3).map((g) => <GuideCard key={g.slug} g={g} />)}</div>
        </div>
      </section>

      <section className="band alt">
        <div className="wrap narrow">
          <h2 className="rv">Frequently asked questions</h2>
          <FAQ items={HOME_FAQS} />
        </div>
      </section>
      <CTABand />
    </>
  );
}
