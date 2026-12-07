import { useMemo, useState } from 'react';
import { BUSINESS, waURL } from '../data/site.js';
import { WhatsAppIcon } from './Footer.jsx';

// sample rates (₹) — indicative only
const SIZES = [['1bhk', '1 BHK', 1], ['2bhk', '2 BHK', 1.45], ['3bhk', '3 BHK', 1.95], ['villa', 'Villa / Independent house', 2.8], ['office', 'Office / Shop', 1.6]];
export const SCOPE = [['kit', 'Modular kitchen', 180000], ['ward', 'Wardrobes', 110000], ['tv', 'TV & living units', 60000], ['bed', 'Bed & study units', 70000], ['ceil', 'False ceiling', 55000], ['pooja', 'Pooja unit', 35000], ['paint', 'Painting', 40000], ['elec', 'Electrical & lighting', 45000]];
const TIERS = [['ess', 'Essential', 0.85], ['pre', 'Premium', 1], ['lux', 'Luxe', 1.45]];
const STYLES = ['Modern', 'Traditional', 'Minimal', 'Luxury', 'Not sure yet'];
const WHENS = ['Immediately', 'Within 1 month', '1–3 months', '3–6 months', 'Just exploring'];
const inr = (n) => '₹' + (n >= 100000 ? (n / 100000).toFixed(1).replace(/\.0$/, '') + ' L' : Math.round(n / 1000) + 'K');

function Radios({ name, opts, value, onChange }) {
  return (
    <div className="opts" role="radiogroup">
      {opts.map((o) => {
        const [v, l] = Array.isArray(o) ? o : [o, o];
        return (
          <label key={v}><input type="radio" name={name} value={v} checked={value === v} onChange={() => onChange(v)} /><span>{l}</span></label>
        );
      })}
    </div>
  );
}

export default function PlanBuilder({ initialScope = ['kit', 'ward'] }) {
  const [size, setSize] = useState('2bhk');
  const [scope, setScope] = useState(initialScope);
  const [tier, setTier] = useState('pre');
  const [style, setStyle] = useState('Modern');
  const [when, setWhen] = useState('1–3 months');
  const [f, setF] = useState({ nm: '', ph: '', area: '', msg: '' });
  const [err, setErr] = useState('');
  const [sentURL, setSentURL] = useState('');

  const sz = SIZES.find((s) => s[0] === size), tr = TIERS.find((t) => t[0] === tier);
  const picked = SCOPE.filter((s) => scope.includes(s[0]));
  const est = useMemo(() => {
    if (!picked.length) return '';
    const mid = picked.reduce((a, s) => a + s[2] * (s[0] === 'kit' ? Math.min(sz[2], 1.4) : sz[2]), 0) * tr[2];
    return `${inr(mid * 0.9)} – ${inr(mid * 1.15)}`;
  }, [picked, sz, tr]);

  const msg = [
    `Hello ${BUSINESS}! 👋`, `I'd like a free interior design consultation.`, ``,
    `🏠 Home: ${sz[1]}`, `🛠 Spaces: ${picked.length ? picked.map((p) => p[1]).join(', ') : '—'}`,
    `✨ Finish: ${tr[1]}`, `🎨 Style: ${style}`, `📅 Timeline: ${when}`,
    ...(est ? [`💰 Website estimate: ${est}`] : []), ...(f.area ? [`📍 Location: ${f.area}`] : []),
    ...(f.msg ? [``, `📝 ${f.msg}`] : []), ``, `Name: ${f.nm || '—'}`, `Mobile: ${f.ph || '—'}`,
  ].join('\n');

  const toggle = (v) => setScope((s) => (s.includes(v) ? s.filter((x) => x !== v) : [...s, v]));
  const submit = (e) => {
    e.preventDefault();
    const ph = f.ph.replace(/[\s-]/g, '');
    const errs = [];
    if (!picked.length) errs.push('pick at least one space');
    if (!f.nm.trim()) errs.push('enter your name');
    if (!/^(\+?91)?[6-9]\d{9}$/.test(ph)) errs.push('enter a valid 10-digit mobile number');
    if (errs.length) { setErr('Please ' + errs.join(', ') + '.'); return; }
    setErr('');
    const url = waURL(msg);
    setSentURL(url);
    window.location.href = url;
  };
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  return (
    <form className="est" onSubmit={submit} noValidate>
      <div className="panel">
        <div className="q"><span>1. Home type</span><Radios name="size" opts={SIZES.map((s) => [s[0], s[1]])} value={size} onChange={setSize} /></div>
        <div className="q"><span>2. Which spaces do you need? <em className="hint">(pick all that apply)</em></span>
          <div className="opts">{SCOPE.map(([v, l]) => (
            <label key={v}><input type="checkbox" checked={scope.includes(v)} onChange={() => toggle(v)} /><span>{l}</span></label>
          ))}</div>
        </div>
        <div className="q"><span>3. Finish level</span><Radios name="tier" opts={TIERS.map((t) => [t[0], t[1]])} value={tier} onChange={setTier} /></div>
        <div className="q"><span>4. Style you like</span><Radios name="style" opts={STYLES} value={style} onChange={setStyle} /></div>
        <div className="q"><span>5. When do you need it?</span><Radios name="when" opts={WHENS} value={when} onChange={setWhen} /></div>
        <div className="q" style={{ margin: 0 }}><span>6. Your details</span>
          <div className="fields">
            <label className="f">Name<input className="t" value={f.nm} onChange={set('nm')} autoComplete="name" placeholder="Your name" /></label>
            <label className="f">Mobile number<input className="t" value={f.ph} onChange={set('ph')} inputMode="tel" autoComplete="tel" placeholder="10-digit number" /></label>
            <label className="f full">Area / City<input className="t" value={f.area} onChange={set('area')} autoComplete="address-level2" placeholder="e.g. Magunta Layout, Nellore" /></label>
            <label className="f full">Anything else? <span className="hint">(optional)</span><textarea value={f.msg} onChange={set('msg')} placeholder="e.g. prefer warm wood finishes, need a study corner" /></label>
          </div>
        </div>
      </div>
      <div className="result" aria-live="polite">
        <small>Estimated budget</small>
        <div className="big" key={est}>{est || 'Pick a space'}</div>
        <small>{est ? `${sz[1]} · ${tr[1]} finish` : 'Select at least one space.'}</small>
        <div className="bubble-head">Your WhatsApp message</div>
        <div className="bubble">{msg}</div>
        <p className="err" role="alert">{err}</p>
        <button className="btn wa-btn" type="submit"><WhatsAppIcon size={22} />Send on WhatsApp</button>
        {sentURL && <a className="fallback" href={sentURL}>WhatsApp didn't open? Tap here</a>}
        <p className="note">Indicative estimate only — final quote after site visit.</p>
      </div>
    </form>
  );
}
