import React from 'react';
import './App.css';
import { Toaster } from 'sonner';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import HowItWorks from './components/HowItWorks';
import ServicesSection from './components/ServicesSection';
import StylistsSection from './components/StylistsSection';
import BookingPreview from './components/BookingPreview';
import TestimonialsSection from './components/TestimonialsSection';
import GallerySection from './components/GallerySection';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Navbar />
      <HeroSection />
      <HowItWorks />
      <ServicesSection />
      <StylistsSection />
      <BookingPreview />
      <TestimonialsSection />
      <GallerySection />
      <LocationSection />
      <Footer />
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default App;