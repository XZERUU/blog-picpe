import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import BlogHomePage from './pages/BlogHomePage';
import BlogListPage from './pages/BlogListPage';
import AncientBeliefsPage from './pages/AncientBeliefsPage';
import CulturalPracticesPage from './pages/CulturalPracticesPage';
import CeramicAgePage from './pages/CeramicAgePage';
import DailyLifePage from './pages/DailyLifePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navigation />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<BlogHomePage />} />
            <Route path="/blog" element={<BlogListPage />} />
            <Route path="/blog/beliefs" element={<AncientBeliefsPage />} />
            <Route path="/blog/practices" element={<CulturalPracticesPage />} />
            <Route path="/blog/ceramic-age" element={<CeramicAgePage />} />
            <Route path="/blog/daily-life" element={<DailyLifePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;