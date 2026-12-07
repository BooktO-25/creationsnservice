import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import './styles.css';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import { GalleryIndex, GalleryCategory } from './pages/Gallery.jsx';
import { GuidesIndex, GuidePage } from './pages/Guides.jsx';
import { HomeInteriors, CommercialIndex, CommercialType } from './pages/Offerings.jsx';
import { Estimate, HowItWorks, Contact } from './pages/Misc.jsx';
import NotFound from './pages/NotFound.jsx';

function Layout() {
  const { pathname, hash } = useLocation();
  // scroll to top (or to #hash) on navigation
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 60);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  // reveal-on-scroll for .rv elements on each page
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { document.querySelectorAll('.rv').forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    const t = setTimeout(() => document.querySelectorAll('.rv:not(.in)').forEach((e) => io.observe(e)), 30);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [pathname]);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="design-gallery" element={<GalleryIndex />} />
          <Route path="design-gallery/:slug" element={<GalleryCategory />} />
          <Route path="guides" element={<GuidesIndex />} />
          <Route path="guides/:slug" element={<GuidePage />} />
          <Route path="offerings/home-interiors" element={<HomeInteriors />} />
          <Route path="offerings/commercial" element={<CommercialIndex />} />
          <Route path="offerings/commercial/:slug" element={<CommercialType />} />
          <Route path="get-estimate" element={<Estimate />} />
          <Route path="how-it-works" element={<HowItWorks />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
