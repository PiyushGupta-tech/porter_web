import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import AmbientGlow from './components/AmbientGlow';
import PageTransition from './components/PageTransition';
import Home from './pages/Home';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import About from './pages/About';
import Quote from './pages/Quote';
import Contact from './pages/Contact';
import Track from './pages/Track';
import Cities from './pages/Cities';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname, hash, search } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      let tries = 0;
      let frame = 0;
      let timer = 0;

      const scrollToHash = () => {
        const el = document.getElementById(id);
        if (!el) return false;
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return true;
      };

      const attempt = () => {
        if (scrollToHash() || tries >= 20) return;
        tries += 1;
        timer = window.setTimeout(() => {
          frame = window.requestAnimationFrame(attempt);
        }, 50);
      };

      attempt();
      return () => {
        window.clearTimeout(timer);
        window.cancelAnimationFrame(frame);
      };
    }
    window.scrollTo(0, 0);
    return undefined;
  }, [pathname, hash, search]);

  return null;
}

function AppLayout() {
  return (
    <div className="site-shell">
      <AmbientGlow />
      <Header />
      <main className="site-main">
        <ScrollToTop />
        <PageTransition>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:serviceId" element={<ServiceDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/quote" element={<Quote />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/track" element={<Track />} />
            <Route path="/cities" element={<Cities />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </PageTransition>
      </main>
      <Footer />
    </div>
  );
}

const rawBase = import.meta.env.BASE_URL || '/';
const routerBasename = rawBase === '/' ? undefined : rawBase.replace(/\/$/, '');

export default function App() {
  return (
    <BrowserRouter basename={routerBasename}>
      <AppLayout />
    </BrowserRouter>
  );
}
