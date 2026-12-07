import { Link } from 'react-router-dom';
import { LINKEDIN, YOUTUBE, waURL, HELLO, PHONE, EMAIL } from '../data/site.js';
import { CATEGORIES } from '../data/gallery.js';
import { COMMERCIAL } from '../data/commercial.js';

export const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" /></svg>
);
export const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" /></svg>
);
export const WhatsAppIcon = ({ size = 30 }) => (
  <svg viewBox="0 0 32 32" width={size} height={size} fill="#fff" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8.9 3.9.8a3.3 3.3 0 0 0 2.1-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.7-.5z" /></svg>
);

export default function Footer() {
  return (
    <>
      <footer>
        <div className="foot">
          <div>
            <div className="logo"><img src="/assets/logo.png" alt="G Creations & Service" /></div>
            <p style={{ marginTop: 14, fontSize: 15 }}>Complete home and commercial interiors — designed, built and installed with care.</p>
            <p style={{ fontSize: 14, color: '#b89b78', margin: 0 }}>{PHONE} · {EMAIL}</p>
          </div>
          <div><h3>Design Gallery</h3>{CATEGORIES.slice(1, 6).map((c) => <Link key={c.slug} to={`/design-gallery/${c.slug}`}>{c.name}</Link>)}<Link to="/design-gallery">All designs</Link></div>
          <div><h3>Offerings</h3><Link to="/offerings/home-interiors">Home interiors</Link><Link to="/offerings/commercial">Commercial spaces</Link>{COMMERCIAL.slice(0, 3).map((c) => <Link key={c.slug} to={`/offerings/commercial/${c.slug}`}>{c.name}</Link>)}</div>
          <div><h3>Company</h3><Link to="/how-it-works">How it works</Link><Link to="/guides">Design guides</Link><Link to="/get-estimate">Free estimate</Link><Link to="/contact">Contact</Link>
            <h3 style={{ marginTop: 18 }}>Follow us</h3>
            <a className="soc" href={LINKEDIN} target="_blank" rel="noopener noreferrer"><LinkedInIcon />LinkedIn</a>
            <a className="soc" href={YOUTUBE} target="_blank" rel="noopener noreferrer"><YouTubeIcon />YouTube</a>
          </div>
        </div>
        <div className="copy">© {new Date().getFullYear()} G Creations &amp; Service. All rights reserved. · Photos: <a href="https://www.pexels.com" target="_blank" rel="noopener noreferrer" style={{ display: 'inline', color: 'inherit' }}>Pexels</a></div>
      </footer>
      <a className="wa" href={waURL(HELLO)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><WhatsAppIcon /></a>
    </>
  );
}
