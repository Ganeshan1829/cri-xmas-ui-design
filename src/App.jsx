import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HeroSnowflakes from './components/HeroSnowflakes';
import Snowfall from './components/Snowfall';
import ChristmasIntro from './components/ChristmasIntro';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AboutPage from './pages/AboutPage';
import InfrastructurePage from './pages/InfrastructurePage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';
import TrackOrderPage from './pages/TrackOrderPage';
import BulkOrderPage from './pages/BulkOrderPage';
import WishlistPage from './pages/WishlistPage';
import CartPage from './pages/CartPage';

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
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <ScrollToTop />
        <ChristmasIntro />
        <Snowfall />
        <HeroSnowflakes />
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/rice-products" element={<ProductsPage />} />
          <Route path="/products" element={<Navigate to="/rice-products" replace />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/about-us" element={<AboutPage />} />
          <Route path="/infrastructure" element={<InfrastructurePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact-us" element={<ContactPage />} />
          <Route path="/track-order" element={<TrackOrderPage />} />
          <Route path="/bulk-order" element={<BulkOrderPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </StoreProvider>
    </BrowserRouter>
  );
}
