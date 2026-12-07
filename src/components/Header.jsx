import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Icon from './Icons.jsx';
import { CATEGORIES } from '../data/gallery.js';
import { COMMERCIAL } from '../data/commercial.js';

const GALLERY_MENU = ['home-interiors', 'modular-kitchen', 'living-room', 'bedroom', 'wardrobe', 'pooja-unit', 'home-office', 'bathroom', '2bhk', '3bhk']
  .map((s) => CATEGORIES.find((c) => c.slug === s));

function Dropdown({ id, label, open, setOpen, wide, active, children }) {
  const isDesk = () => window.matchMedia('(min-width: 981px)').matches;
  const isOpen = open === id;
  return (
    <div
      className={`dd${isOpen ? ' open' : ''}${active ? ' act' : ''}`}
      onMouseEnter={() => isDesk() && setOpen(id)}
      onMouseLeave={() => isDesk() && setOpen(null)}
    >
      <button type="button" aria-expanded={isOpen} aria-haspopup="true"
        onClick={(e) => { e.stopPropagation(); setOpen(isDesk() ? id : isOpen ? null : id); }}>
        {label}
      </button>
      <div className={`panel-dd ${wide ? 'mega' : 'offer'}`}>{children}</div>
    </div>
  );
}

export default function Header() {
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const ref = useRef(null);

  useEffect(() => { setMenu(false); setOpen(null); }, [pathname]);
  useEffect(() => {
    const onDoc = (e) => { if (!ref.current?.contains(e.target)) setOpen(null); };
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(null); setMenu(false); } };
    const onScroll = () => setScrolled(window.scrollY > 10);
    document.addEventListener('click', onDoc);
    document.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { document.removeEventListener('click', onDoc); document.removeEventListener('keydown', onKey); window.removeEventListener('scroll', onScroll); };
  }, []);

  return (
    <header ref={ref} className={scrolled ? 'scrolled' : ''}>
      <nav className="nav" aria-label="Main">
        <Link className="brand" to="/"><img src="/assets/icon.png" alt="" /><b>Creations &amp; Service</b></Link>
        <div className={`links${menu ? ' open' : ''}`} id="links">
          <Dropdown id="gal" label="Design Gallery" wide open={open} setOpen={setOpen} active={pathname.startsWith('/design-gallery')}>
            {GALLERY_MENU.map((c) => (
              <Link key={c.slug} to={`/design-gallery/${c.slug}`}><Icon name={c.icon} /><b>{c.short || c.name}</b></Link>
            ))}
            <Link to="/design-gallery" className="all">View full gallery →</Link>
          </Dropdown>
          <Dropdown id="off" label="Offerings" open={open} setOpen={setOpen} active={pathname.startsWith('/offerings')}>
            <Link to="/offerings/home-interiors"><Icon name="home" /><span><b>Home Interiors</b><small>End-to-end home interior solutions</small></span></Link>
            <Link to="/offerings/commercial"><Icon name="commercial" /><span><b>Commercial Spaces</b><small>{COMMERCIAL.map((c) => c.name.split(' ')[0]).join(', ')}</small></span></Link>
          </Dropdown>
          <NavLink to="/guides">Guides</NavLink>
          <NavLink to="/how-it-works">How it works</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>
        <Link className="btn gold" to="/get-estimate">Get free estimate</Link>
        <button className="menu" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="links" onClick={() => setMenu((m) => !m)}>{menu ? '✕' : '☰'}</button>
      </nav>
    </header>
  );
}
