
import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';

import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import WorkWithMePage from './pages/WorkWithMePage';
import BlogPage from './pages/BlogPage';
import ClientPortalPage from './pages/ClientPortalPage';
import AIChatWidget from './components/AIChatWidget';
import CookieConsent from './components/CookieConsent';
import NewsletterPopup from './components/NewsletterPopup';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-brand-beige dark:bg-brand-dark-bg text-brand-charcoal dark:text-brand-dark-text transition-colors duration-300">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/work-with-me" element={<WorkWithMePage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/client-portal" element={<ClientPortalPage />} />
            </Routes>
          </main>
          <Footer />
          <AIChatWidget />
          <CookieConsent />
          <NewsletterPopup />
        </div>
      </HashRouter>
    </ThemeProvider>
  );
}

export default App;
