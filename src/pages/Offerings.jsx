import { Link, useParams } from 'react-router-dom';
import { CATEGORIES } from '../data/gallery.js';
import { COMMERCIAL, getCommercial } from '../data/commercial.js';
import { px } from '../data/site.js';
import { CTABand, FAQ, PageHero, PhotoGrid, Tiles, useTitle } from '../components/ui.jsx';
import CommercialForm from '../components/CommercialForm.jsx';
import Icon from '../components/Icons.jsx';
import { CatCard, Flow, WHY } from './shared.jsx';
import NotFound from './NotFound.jsx';

const PACKAGES = [
  ['Essential', 'Durable laminates, quality hardware and smart storage — the everyday must-haves done right.', ['Modular kitchen', 'Wardrobes', 'TV unit', 'Standard hardware']],
  ['Premium', 'Our most popular choice: richer finishes, soft-close fittings and false ceilings with lighting.', ['Everything in Essential', 'Acrylic / PU accents', 'False ceiling & lighting', 'Soft-close hardware']],
  ['Luxe', 'Statement interiors with veneer, stone and designer lighting throughout.', ['Everything in Premium', 'Veneer & stone finishes', 'Walk-in wardrobes', 'Designer lighting']],
];

export function HomeInteriors() {
  useTitle('Home Interiors', 'End-to-end home interiors: modular kitchens, wardrobes, living rooms, bedrooms, pooja units and complete 2BHK–villa interiors.');
  return (
    <>
      <PageHero crumbs={[['Offerings'], ['Home Interiors']]} kicker="End-to-end interior solutions" title="Home interiors, designed and delivered by one team" intro="From the first measurement to the day you move in — design, manufacturing, installation and after-sales service, all under one roof." img={3797991} alt="Contemporary living room">
        <div className="cta"><Link className="btn gold" to="/get-estimate">Get free estimate</Link><Link className="btn ghost light" to="/design-gallery">See designs</Link></div>
      </PageHero>
      <section className="band">
        <div className="wrap">
          <h2 className="rv">Everything your home needs</h2>
          <p className="lede rv">Choose one room or the complete home. Open any space to see designs and ideas.</p>
          <div className="cards">{CATEGORIES.slice(1).map((c, i) => <CatCard key={c.slug} c={c} i={i} />)}</div>
        </div>
      </section>
      <section className="band alt">
        <div className="wrap">
          <h2 className="rv">Choose your finish level</h2>
          <p className="lede rv">Every package is fully customised — these are starting points, not fixed menus.</p>
          <div className="pkgs">{PACKAGES.map(([n, d, list], i) => (
            <div className={`pkg rv${i === 1 ? ' hot' : ''}`} key={n}>{i === 1 && <span className="badge">Most popular</span>}<h3>{n}</h3><p>{d}</p><ul>{list.map((l) => <li key={l}>{l}</li>)}</ul><Link className={`btn ${i === 1 ? 'gold' : 'ghost'}`} to="/get-estimate">Get estimate</Link></div>
          ))}</div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2 className="rv">Why homeowners choose us</h2>
          <div className="why">{WHY.map(([icon, t, d], i) => <div className="tile rv" key={t} style={{ '--d': `${i * 0.08}s` }}>{icon}<h3>{t}</h3><p>{d}</p></div>)}</div>
        </div>
      </section>
      <section className="band alt">
        <div className="wrap"><div className="shead"><div><h2 className="rv">How it works</h2><p className="lede rv">Six clear steps, with payments tied to progress.</p></div><Link className="btn ghost" to="/how-it-works">Full process</Link></div><Flow /></div>
      </section>
      <CTABand />
    </>
  );
}

export function CommercialIndex() {
  useTitle('Commercial Interiors', 'Commercial interior design for offices, retail stores, showrooms, restaurants, cafés, clinics and salons.');
  return (
    <>
      <PageHero crumbs={[['Offerings'], ['Commercial Spaces']]} kicker="Spaces that work for you" title="Commercial interiors, delivered on time" intro="Offices, shops, showrooms, restaurants, clinics and salons — designed, built and installed by one accountable team." img={28715052} alt="Bright modern office">
        <div className="stats"><div><b>1 team</b><span>Design to handover</span></div><div><b>3D</b><span>Designs before work</span></div><div><b>Itemised</b><span>Transparent quotes</span></div></div>
        <div className="cta"><a className="btn gold" href="#enquire">Get a commercial quote</a><a className="btn ghost light" href="#spaces">See spaces</a></div>
      </PageHero>
      <section className="band" id="spaces">
        <div className="wrap">
          <h2 className="rv">Spaces we design</h2>
          <p className="lede rv">Every commercial space has its own goals — more footfall, faster service, happier staff. We design around them.</p>
          <div className="cards three">{COMMERCIAL.map((c, i) => (
            <Link key={c.slug} to={`/offerings/commercial/${c.slug}`} className="ccard rv" style={{ '--d': `${i * 0.06}s` }}>
              <div className="cimg"><img src={px(c.hero, 700, 500)} alt={c.photos[0][1]} loading="lazy" /></div>
              <div><div className="cic"><Icon name={c.icon} /></div><h3>{c.name}</h3><p>{c.tagline}</p><span className="more">Learn more →</span></div>
            </Link>
          ))}</div>
        </div>
      </section>
      <section className="band alt">
        <div className="wrap">
          <h2 className="rv">How commercial projects work</h2>
          <p className="lede rv">A clear five-step process, so you always know what's happening and when you can open.</p>
          <Tiles numbered items={[['Site visit & brief', 'We measure the space and understand your brand, footfall and budget.'], ['Layout & 3D design', 'Space planning, then 3D views so you see the result before work starts.'], ['Itemised quote', 'A clear bill of quantities listing materials, brands and timelines.'], ['Fast execution', 'Our supervised crew works to schedule, including after hours where needed.'], ['Handover & support', 'Snag-free handover, with maintenance support after you open.']]} />
        </div>
      </section>
      <section className="band" id="enquire">
        <div className="wrap contact">
          <div>
            <h2>Tell us about your space</h2>
            <p className="lede">Share a few details on WhatsApp. Our commercial designer will call you to plan a site visit.</p>
            <FAQ items={[['Do you work on rented premises?', "Yes. We design fit-outs that can be dismantled or reused, and work within your landlord's rules."], ['Can you work while our business is open?', 'Yes. We plan work in phases or outside business hours to minimise disruption.'], ['Do you handle electrical, AC and false ceiling work?', 'Yes. Civil, electrical, false ceiling, painting, flooring and furniture are handled by one team.']]} />
          </div>
          <CommercialForm />
        </div>
      </section>
    </>
  );
}

export function CommercialType() {
  const { slug } = useParams();
  const c = getCommercial(slug);
  useTitle(c ? `${c.name} Interiors` : 'Not found', c?.intro);
  if (!c) return <NotFound />;
  const others = COMMERCIAL.filter((x) => x.slug !== c.slug);
  return (
    <>
      <PageHero crumbs={[['Offerings'], ['Commercial', '/offerings/commercial'], [c.name]]} kicker={c.tagline} title={`${c.name} interior design`} intro={c.intro} img={c.hero} alt={c.photos[0][1]}>
        <div className="cta"><a className="btn gold" href="#enquire">Get a quote</a><a className="btn ghost light" href="#work">See designs</a></div>
      </PageHero>
      <section className="band">
        <div className="wrap two">
          <div>
            <h2 className="rv">What we deliver</h2>
            <ul className="checks">{c.services.map((s) => <li key={s} className="rv">{s}</li>)}</ul>
          </div>
          <div>
            <h2 className="rv">The difference it makes</h2>
            <div className="bens">{c.benefits.map(([t, d]) => <div key={t} className="tile rv"><h3>{t}</h3><p>{d}</p></div>)}</div>
          </div>
        </div>
      </section>
      <section className="band alt" id="work">
        <div className="wrap"><h2 className="rv">Design inspiration</h2><p className="lede rv">Tap any photo to view it larger.</p><PhotoGrid photos={c.photos} /></div>
      </section>
      <section className="band" id="enquire">
        <div className="wrap contact">
          <div><h2>Get a quote for your {c.name.toLowerCase()}</h2><p className="lede">Share a few details on WhatsApp and we'll plan a site visit.</p><FAQ items={c.faqs} /></div>
          <CommercialForm type={c.name} />
        </div>
      </section>
      <section className="band alt">
        <div className="wrap"><h2 className="rv">Other commercial spaces</h2><div className="pills">{others.map((o) => <Link key={o.slug} to={`/offerings/commercial/${o.slug}`}>{o.name}</Link>)}</div></div>
      </section>
    </>
  );
}
