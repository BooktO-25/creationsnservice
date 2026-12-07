import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { px, waURL } from '../data/site.js';
import { WhatsAppIcon } from './Footer.jsx';

export function useTitle(title, desc) {
  useEffect(() => {
    document.title = title ? `${title} | G Creations & Service` : 'G Creations & Service — Home & Commercial Interiors';
    if (desc) document.querySelector('meta[name="description"]')?.setAttribute('content', desc);
  }, [title, desc]);
}

export function Crumbs({ items }) {
  return (
    <nav className="crumb" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      {items.map(([label, to]) => (
        <span key={label}> / {to ? <Link to={to}>{label}</Link> : <span aria-current="page">{label}</span>}</span>
      ))}
    </nav>
  );
}

export function PageHero({ crumbs, kicker, title, intro, img, alt, children }) {
  return (
    <section className="band phero-wrap">
      <div className="wrap">
        {crumbs && <Crumbs items={crumbs} />}
        <div className="chero">
          <img src={px(img, 1600, 900)} srcSet={`${px(img, 800, 600)} 800w, ${px(img, 1600, 900)} 1600w`} sizes="(max-width:760px) 100vw, 1240px" alt={alt || ''} fetchpriority="high" />
          <div>
            {kicker && <div className="script">{kicker}</div>}
            <h1>{title}</h1>
            {intro && <p className="lede">{intro}</p>}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

export function PhotoGrid({ photos }) {
  const dlg = useRef(null);
  const [cur, setCur] = useState(null);
  const open = (i) => { setCur(i); dlg.current?.showModal(); };
  const step = (d) => setCur((c) => (c + d + photos.length) % photos.length);
  useEffect(() => {
    const k = (e) => { if (!dlg.current?.open) return; if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  });
  return (
    <>
      <div className={`pics n${Math.min(photos.length, 6)}`}>
        {photos.map(([id, alt], i) => (
          <button type="button" key={id + '-' + i} onClick={() => open(i)} aria-label={`View larger: ${alt}`}>
            <img src={i === 0 ? px(id, 1000, 750) : px(id, 600, 450)} alt={alt} loading={i < 3 ? 'eager' : 'lazy'} />
          </button>
        ))}
      </div>
      <dialog className="lb" ref={dlg} onClick={(e) => e.target === dlg.current && dlg.current.close()} aria-label="Photo viewer">
        {cur !== null && (
          <>
            <img src={px(photos[cur][0], 1600, 1100)} alt={photos[cur][1]} />
            <p>{photos[cur][1]} · {cur + 1} / {photos.length}</p>
            {photos.length > 1 && <>
              <button type="button" className="lbp" onClick={() => step(-1)} aria-label="Previous photo">‹</button>
              <button type="button" className="lbn" onClick={() => step(1)} aria-label="Next photo">›</button>
            </>}
          </>
        )}
        <button type="button" className="lbx" onClick={() => dlg.current.close()} aria-label="Close">×</button>
      </dialog>
    </>
  );
}

export function FAQ({ items }) {
  return (
    <div className="faq">
      {items.map(([q, a], i) => (
        <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>
      ))}
    </div>
  );
}

export function CTABand({ title = 'Ready to design your space?', text = 'Book a free design consultation. Our designer will visit, measure and share a free 3D design with an itemised quote.', wa }) {
  return (
    <section className="band ctaband">
      <div className="wrap ctain">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta">
          <Link className="btn gold" to="/get-estimate">Get free estimate</Link>
          <a className="btn wa-btn" href={waURL(wa || "Hello G Creations & Service! I'd like a free design consultation.")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={20} />WhatsApp us</a>
        </div>
      </div>
    </section>
  );
}

export function Tiles({ items, numbered }) {
  return (
    <div className="why">
      {items.map(([t, d], i) => (
        <div className="tile rv" key={t} style={{ '--d': `${i * 0.08}s` }}>
          {numbered && <span className="num">{String(i + 1).padStart(2, '0')}</span>}
          <h3>{t}</h3><p>{d}</p>
        </div>
      ))}
    </div>
  );
}
