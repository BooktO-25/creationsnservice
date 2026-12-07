import { Link } from 'react-router-dom';
import { useTitle } from '../components/ui.jsx';

export default function NotFound() {
  useTitle('Page not found');
  return (
    <section className="band" style={{ minHeight: '50vh' }}>
      <div className="wrap narrow" style={{ textAlign: 'center' }}>
        <div className="script" style={{ font: '400 40px/1 "Great Vibes", cursive', color: 'var(--gold)' }}>Oops</div>
        <h1>We couldn't find that page</h1>
        <p className="lede" style={{ margin: '0 auto 24px' }}>The page may have moved. Try the design gallery or head back home.</p>
        <div className="cta" style={{ justifyContent: 'center' }}><Link className="btn gold" to="/">Back to home</Link><Link className="btn ghost" to="/design-gallery">Design gallery</Link></div>
      </div>
    </section>
  );
}
