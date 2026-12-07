import { Link } from 'react-router-dom';
import { ADDRESS, EMAIL, HELLO, LINKEDIN, PHONE, YOUTUBE, waURL } from '../data/site.js';
import { CTABand, Crumbs, FAQ, Tiles, useTitle } from '../components/ui.jsx';
import PlanBuilder from '../components/PlanBuilder.jsx';
import { LinkedInIcon, YouTubeIcon, WhatsAppIcon } from '../components/Footer.jsx';
import { Flow, HOME_FAQS, SESSION } from './shared.jsx';

export function Estimate() {
  useTitle('Free Estimate', 'Get an instant indicative estimate for your home interiors and send it to our designer on WhatsApp.');
  return (
    <section className="band">
      <div className="wrap">
        <Crumbs items={[['Free Estimate']]} />
        <h1>Get your free estimate</h1>
        <p className="lede">Tap your preferences below. We turn them into a ready-to-send WhatsApp message with an indicative budget — press send and our designer takes it from there.</p>
        <PlanBuilder />
      </div>
    </section>
  );
}

export function HowItWorks() {
  useTitle('How It Works', 'Our six-step interior process: site visit, booking, 3D design, production, installation and handover.');
  return (
    <>
      <section className="band" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <Crumbs items={[['How it works']]} />
          <h1>How it works</h1>
          <p className="lede">A clear, stress-free process with fixed milestones — and you only pay as each stage is completed.</p>
        </div>
      </section>
      <section className="band">
        <div className="wrap"><h2>Step 1: your free design session</h2><p className="lede">What happens when you meet our designer.</p><Tiles numbered items={SESSION} /></div>
      </section>
      <section className="band alt">
        <div className="wrap"><h2>From design to move-in</h2><p className="lede">Six steps with payments tied to progress.</p><Flow /></div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2>What you can count on</h2>
          <Tiles items={[['Itemised quote', 'Materials, brands, hardware and labour listed line by line.'], ['Supervised crew', 'Our own team handles carpentry, electrical, ceiling and painting.'], ['Quality checks', 'Every stage is checked before the next one starts.'], ['After-sales service', 'A dedicated contact for adjustments after you move in.']]} />
        </div>
      </section>
      <section className="band alt"><div className="wrap narrow"><h2>Frequently asked questions</h2><FAQ items={HOME_FAQS} /></div></section>
      <CTABand />
    </>
  );
}

export function Contact() {
  useTitle('Contact Us', 'Visit our studio, call us or message us on WhatsApp.');
  const info = [
    [<path key="p" d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />, 'Call us', PHONE],
    [<g key="m"><path d="M4 4h16v16H4z" /><path d="m22 6-10 7L2 6" /></g>, 'Email', EMAIL],
    [<g key="a"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></g>, 'Visit our studio', ADDRESS],
  ];
  return (
    <section className="band">
      <div className="wrap">
        <Crumbs items={[['Contact']]} />
        <div className="contact">
          <div>
            <h1>Visit or reach us</h1>
            <p className="lede">Visit our studio, call us, or send your plan on WhatsApp — whichever is easiest for you.</p>
            <div className="info">{info.map(([ic, t, v]) => (
              <div key={t}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">{ic}</svg><span><b>{t}</b><br />{v}</span></div>
            ))}</div>
            <div className="socials">
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer"><LinkedInIcon /><span>LinkedIn</span></a>
              <a href={YOUTUBE} target="_blank" rel="noopener noreferrer"><YouTubeIcon /><span>YouTube</span></a>
            </div>
            <p className="note">Phone, email and address are sample details for this draft.</p>
          </div>
          <div className="panel cta-card">
            <h3>Prefer to talk first?</h3>
            <p className="lede" style={{ fontSize: 16 }}>Message us directly — we usually reply within a few hours. Or build your plan and get an instant estimate.</p>
            <div className="cta"><a className="btn wa-btn" href={waURL(HELLO)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={20} />Chat on WhatsApp</a><Link className="btn gold" to="/get-estimate">Get free estimate</Link></div>
          </div>
        </div>
      </div>
    </section>
  );
}
