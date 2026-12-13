import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { InsightsPage } from './pages/InsightsPage';
import { InsightDetailPage } from './pages/InsightDetailPage';
import { ContactPage } from './pages/ContactPage';
import { GetStartedPage } from './pages/GetStartedPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function NotFoundPage() {
  return (
    <div className="mx-auto max-w-[760px] px-4 py-24 text-center space-y-5">
      <p className="font-mono text-xs font-semibold text-[#8C6E33]">404</p>
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0E1E19]">
        Page not found
      </h1>
      <p className="text-sm sm:text-base text-[#4B5E57]">
        The page you requested could not be found. Return to the homepage or explore our portfolio
        and services.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="rounded-full bg-[#3C6E3D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2E5730]"
        >
          Back to Home
        </Link>
        <Link
          to="/portfolio"
          className="rounded-full border border-[#3C6E3D]/25 px-6 py-3 text-sm font-semibold text-[#063D2C] hover:bg-[#F5F8F3]"
        >
          Explore Portfolio
        </Link>
      </div>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/portfolio/:slug" element={<ProjectDetailPage />} />
        <Route path="/insights" element={<InsightsPage />} />
        <Route path="/insights/:slug" element={<InsightDetailPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/get-started" element={<GetStartedPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        {/* Nature-inspired forest/moss outer frame surrounding the rounded website shell */}
        <div className="min-h-screen bg-gradient-to-b from-[#4B6B41] via-[#5B7D4C] to-[#3B5937] p-2 sm:p-4 lg:p-6">
          <div className="mx-auto max-w-[1360px] min-h-[calc(100vh-3rem)] flex flex-col rounded-[24px] sm:rounded-[30px] bg-white text-[#0E1E19] shadow-[0_30px_90px_-20px_rgba(4,28,16,0.55)] overflow-x-clip">
            <Navbar />
            <main className="flex-1">
              <AnimatedRoutes />
            </main>
            <Footer />
          </div>
          <WhatsAppFloatingButton />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
