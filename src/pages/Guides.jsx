import { Link, useParams } from 'react-router-dom';
import { GUIDES, getGuide } from '../data/guides.js';
import { CATEGORIES } from '../data/gallery.js';
import { px } from '../data/site.js';
import { CTABand, Crumbs, useTitle } from '../components/ui.jsx';
import { GuideCard } from './shared.jsx';
import NotFound from './NotFound.jsx';

export function GuidesIndex() {
  useTitle('Design Guides', 'Practical interior design guides on kitchen layouts, finishes, plywood grades, false ceilings, pooja units and budgeting.');
  return (
    <>
      <section className="band" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <Crumbs items={[['Guides']]} />
          <h1>Design Guides</h1>
          <p className="lede">Short, practical reads to help you choose layouts, materials and budgets with confidence.</p>
        </div>
      </section>
      <section className="band"><div className="wrap"><div className="arts">{GUIDES.map((g) => <GuideCard key={g.slug} g={g} />)}</div></div></section>
      <CTABand />
    </>
  );
}

export function GuidePage() {
  const { slug } = useParams();
  const g = getGuide(slug);
  useTitle(g ? g.title : 'Not found', g?.summary);
  if (!g) return <NotFound />;
  const more = GUIDES.filter((x) => x.slug !== g.slug).slice(0, 3);
  const cats = CATEGORIES.filter((c) => c.guides.includes(g.slug)).slice(0, 4);
  return (
    <>
      <article className="band article">
        <div className="wrap narrow">
          <Crumbs items={[['Guides', '/guides'], [g.tag]]} />
          <span className="tag">{g.tag} · {g.read} read</span>
          <h1>{g.title}</h1>
          <p className="lede">{g.summary}</p>
          <img className="aimg" src={px(g.img, 1200, 640)} alt="" />
          {g.sections.map(([h, t]) => (<section key={h}><h2>{h}</h2><p>{t}</p></section>))}
          <aside className="takeaway"><b>Key takeaway</b><p>{g.takeaway}</p></aside>
          {cats.length > 0 && (<div className="pills" style={{ marginTop: 28 }}><span className="pl">See designs:</span>{cats.map((c) => <Link key={c.slug} to={`/design-gallery/${c.slug}`}>{c.name}</Link>)}</div>)}
        </div>
      </article>
      <section className="band alt">
        <div className="wrap"><h2>More guides</h2><div className="arts">{more.map((m) => <GuideCard key={m.slug} g={m} />)}</div></div>
      </section>
      <CTABand title="Have questions about your project?" text="Talk to our designer — we'll help you pick the right layout, materials and budget for your home." />
    </>
  );
}
