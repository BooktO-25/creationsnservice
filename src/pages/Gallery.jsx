import { Link, useParams } from 'react-router-dom';
import { CATEGORIES, getCategory } from '../data/gallery.js';
import { getGuide } from '../data/guides.js';
import { waURL } from '../data/site.js';
import { CTABand, FAQ, PageHero, PhotoGrid, useTitle, Crumbs } from '../components/ui.jsx';
import { CatCard, GuideCard } from './shared.jsx';
import NotFound from './NotFound.jsx';

export function GalleryIndex() {
  useTitle('Design Gallery', 'Interior design ideas for kitchens, living rooms, bedrooms, wardrobes, pooja units, bathrooms, 2BHK and 3BHK homes.');
  return (
    <>
      <section className="band" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <Crumbs items={[['Design Gallery']]} />
          <h1>Design Gallery</h1>
          <p className="lede">Browse interior ideas room by room. Open any category to see photos, popular styles, design tips and answers to common questions.</p>
        </div>
      </section>
      <section className="band">
        <div className="wrap"><div className="cards">{CATEGORIES.map((c, i) => <CatCard key={c.slug} c={c} i={i} />)}</div></div>
      </section>
      <CTABand />
    </>
  );
}

export function GalleryCategory() {
  const { slug } = useParams();
  const c = getCategory(slug);
  const title = c ? `${c.short || c.name} Designs` : '';
  useTitle(c ? title : 'Not found', c?.intro);
  if (!c) return <NotFound />;
  const wa = `Hello G Creations & Service! I saw the ${c.name} designs on your website and would like a similar look for my home. Please share details.`;
  const others = CATEGORIES.filter((x) => x.slug !== c.slug);
  return (
    <>
      <PageHero crumbs={[['Design Gallery', '/design-gallery'], [c.name]]} kicker={c.tagline} title={title} intro={c.intro} img={c.hero} alt={c.photos[0][1]}>
        <div className="cta"><Link className="btn gold" to="/get-estimate">Get free estimate</Link><a className="btn ghost light" href="#ideas">See designs</a></div>
      </PageHero>

      <section className="band" id="ideas">
        <div className="wrap">
          <h2 className="rv">{c.name} design ideas</h2>
          <p className="lede rv">Tap any photo to view it larger.</p>
          <PhotoGrid photos={c.photos} />
        </div>
      </section>

      <section className="band alt">
        <div className="wrap">
          <h2 className="rv">Popular options</h2>
          <div className="why">{c.types.map(([t, d], i) => <div className="tile rv" key={t} style={{ '--d': `${i * 0.08}s` }}><span className="num">{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></div>)}</div>
        </div>
      </section>

      <section className="band">
        <div className="wrap guide">
          <div>
            <h2 className="rv">Design tips</h2>
            <ul className="tips">{c.tips.map(([t, d]) => <li key={t} className="rv"><b>{t}</b>{d}</li>)}</ul>
          </div>
          <div className="getlook rv">
            <h3>Love this look?</h3>
            <p>Send us these designs on WhatsApp. Our designer will plan it for your home, with a free 3D design and itemised quote.</p>
            <div className="cta"><a className="btn gold" href={waURL(wa)} target="_blank" rel="noopener noreferrer">Get this look</a><Link className="btn ghost" to="/get-estimate">Plan my home</Link></div>
          </div>
        </div>
      </section>

      <section className="band alt">
        <div className="wrap two">
          <div><h2 className="rv">{c.name} FAQs</h2><FAQ items={c.faqs} /></div>
          <div><h2 className="rv">Related guides</h2><div className="arts one">{c.guides.map((s) => getGuide(s)).filter(Boolean).map((g) => <GuideCard key={g.slug} g={g} />)}</div></div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="rv">Explore more designs</h2>
          <div className="pills">{others.map((o) => <Link key={o.slug} to={`/design-gallery/${o.slug}`}>{o.name}</Link>)}</div>
        </div>
      </section>
      <CTABand title={`Planning your ${c.name.toLowerCase()}?`} wa={wa} />
    </>
  );
}
