import { useState } from 'react';
import { COMMERCIAL } from '../data/commercial.js';
import { BUSINESS, waURL } from '../data/site.js';

export default function CommercialForm({ type }) {
  const [v, setV] = useState({ type: type || COMMERCIAL[0].name, area: '', city: '', when: 'Within 1 month', name: '', phone: '', note: '' });
  const [err, setErr] = useState('');
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    if (!v.name.trim() || !/^(\+?91)?[6-9]\d{9}$/.test(v.phone.replace(/[\s-]/g, ''))) { setErr('Please enter your name and a valid 10-digit mobile number.'); return; }
    setErr('');
    const L = [`Hello ${BUSINESS}! 👋`, "I'd like a quote for a commercial interior project.", '',
      `🏢 Space: ${v.type}`, `📐 Area: ${v.area ? v.area + ' sq ft' : '—'}`, `📍 Location: ${v.city || '—'}`, `📅 Start: ${v.when}`,
      ...(v.note ? [`📝 ${v.note}`] : []), '', `Name: ${v.name}`, `Phone: ${v.phone}`];
    window.open(waURL(L.join('\n')), '_blank', 'noopener');
  };
  return (
    <form className="panel cform" onSubmit={submit} noValidate>
      <label>Type of space<select value={v.type} onChange={set('type')}>{COMMERCIAL.map((c) => <option key={c.slug}>{c.name}</option>)}<option>Other</option></select></label>
      <label>Approx. area (sq ft)<input className="t" value={v.area} onChange={set('area')} inputMode="numeric" placeholder="e.g. 1200" /></label>
      <label>City / location<input className="t" value={v.city} onChange={set('city')} placeholder="e.g. Nellore" /></label>
      <label>When do you want to start?<select value={v.when} onChange={set('when')}>{['Immediately', 'Within 1 month', '1–3 months', 'Just exploring'].map((o) => <option key={o}>{o}</option>)}</select></label>
      <label>Your name<input className="t" value={v.name} onChange={set('name')} autoComplete="name" placeholder="Name" /></label>
      <label>Mobile number<input className="t" value={v.phone} onChange={set('phone')} type="tel" autoComplete="tel" placeholder="10-digit number" /></label>
      <label className="full">Anything else?<textarea value={v.note} onChange={set('note')} placeholder="Brand, budget, special requirements…" /></label>
      {err && <p className="err full" role="alert">{err}</p>}
      <button className="btn gold full" type="submit">Send enquiry on WhatsApp</button>
    </form>
  );
}
