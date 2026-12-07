// Original line icons in the logo's gold + brown
const G = '#c27211', B = '#823500';
const S = ({ children }) => (
  <svg viewBox="0 0 40 40" fill="none" stroke={B} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);

const paths = {
  home: <><path d="M6 19 20 7l14 12" /><path d="M10 16v17h20V16" /><rect x="17" y="23" width="6" height="10" fill={G} stroke="none" opacity=".85" /><path d="M27 8v5" /></>,
  kitchen: <><path d="M5 33h30" /><rect x="6" y="20" width="28" height="13" rx="1.5" /><path d="M20 20v13M13 25h2M25 25h2" /><rect x="8" y="8" width="10" height="6" rx="1" /><rect x="22" y="8" width="10" height="6" rx="1" /><path d="M17 20v-3h6v3" stroke={G} /></>,
  living: <><rect x="5" y="22" width="30" height="8" rx="2" /><path d="M5 22v-3a2 2 0 0 1 2-2h26a2 2 0 0 1 2 2v3M8 30v3M32 30v3" /><rect x="12" y="6" width="16" height="9" rx="1" /><path d="M15 12l3-3 3 3 2-2 3 3" stroke={G} /></>,
  bedroom: <><path d="M5 33V18M35 33V24M5 24h30M5 28h30" /><rect x="8" y="19" width="9" height="5" rx="2" fill={G} stroke="none" opacity=".8" /><path d="M20 7 9 14h22z" /></>,
  wardrobe: <><rect x="8" y="5" width="24" height="30" rx="1.5" /><path d="M20 5v30M17 18v4M23 18v4" /><rect x="26" y="9" width="4" height="10" fill={G} stroke="none" opacity=".85" /></>,
  pooja: <><path d="M10 34V16a10 10 0 0 1 20 0v18z" /><path d="M14 34V18a6 6 0 0 1 12 0v16" /><path d="M20 27c-2 0-3-1.6-3-3 0-2 3-5 3-5s3 3 3 5c0 1.4-1 3-3 3z" fill={G} stroke="none" /><path d="M7 34h26" /></>,
  dining: <><path d="M6 18h28M10 18v14M30 18v14" /><circle cx="20" cy="12" r="4" stroke={G} /><path d="M4 26h6M30 26h6" /></>,
  bath: <><path d="M5 20h30v4a8 8 0 0 1-8 8H13a8 8 0 0 1-8-8z" /><path d="M9 20V9a3 3 0 0 1 6 0" /><path d="M12 32l-1 3M28 32l1 3" /><path d="M24 13l2 2M28 11l2 2M26 9l2 2" stroke={G} /></>,
  office: <><path d="M5 26h30M9 26v8M31 26v8" /><rect x="13" y="12" width="14" height="10" rx="1" /><path d="M20 22v4" /><circle cx="31" cy="9" r="3" stroke={G} /></>,
  bhk2: <><rect x="5" y="7" width="30" height="26" rx="1" /><path d="M5 20h16M21 7v26" /><rect x="24" y="10" width="8" height="8" fill={G} stroke="none" opacity=".85" /></>,
  bhk3: <><rect x="5" y="7" width="30" height="26" rx="1" /><path d="M5 18h12M17 7v26M17 24h18M26 7v17" /><rect x="28" y="10" width="5" height="11" fill={G} stroke="none" opacity=".85" /><rect x="8" y="21" width="6" height="9" fill={B} stroke="none" opacity=".25" /></>,
  commercial: <><path d="M6 34V12l10-5v27M16 34V14h18v20M4 34h32" /><path d="M20 19h2M26 19h2M20 24h2M26 24h2M20 29h2M26 29h2M10 15h2M10 20h2M10 25h2" stroke={G} /></>,
  shop: <><path d="M6 15h28l-2-7H8z" /><path d="M8 15v19h24V15" /><path d="M14 34v-9h6v9" /><rect x="23" y="20" width="6" height="5" stroke={G} /><path d="M6 15a3.5 3.5 0 0 0 7 0 3.5 3.5 0 0 0 7 0 3.5 3.5 0 0 0 7 0 3.5 3.5 0 0 0 7 0" /></>,
  cafe: <><path d="M8 16h18v8a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8z" /><path d="M26 18h3a3 3 0 0 1 0 6h-3" /><path d="M6 35h24" /><path d="M14 6c-1 2 1 3 0 5M19 6c-1 2 1 3 0 5" stroke={G} /></>,
  clinic: <><rect x="6" y="9" width="28" height="25" rx="2" /><path d="M14 9V6h12v3" /><path d="M20 15v12M14 21h12" stroke={G} strokeWidth="2.4" /></>,
  salon: <><circle cx="11" cy="28" r="4" /><circle cx="22" cy="28" r="4" /><path d="M13.5 25 30 6M19.5 25 9 10" /><circle cx="31" cy="14" r="2" stroke={G} /></>,
};

export default function Icon({ name }) {
  return <S>{paths[name] || paths.home}</S>;
}
