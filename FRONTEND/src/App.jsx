import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import Home from './pages/Home';
import TourismMap from './pages/TourismMap';
import SpotDetail from './pages/SpotDetail';
import Gallery from './pages/Gallery';
import NewsDetail from './pages/NewsDetail';
import Profile from './pages/Profile';
import Contact from './pages/Contact';
import PromoHotel from './pages/PromoHotel';
import Event from './pages/Event';
import Pejabat from './pages/Pejabat';
import Bidang from './pages/Bidang';

function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/news/:id" element={<NewsDetail />} />
        <Route path="/map" element={<TourismMap />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/spot/:id" element={<SpotDetail />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/promo" element={<PromoHotel />} />
        <Route path="/event" element={<Event />} />
        <Route path="/pejabat" element={<Pejabat />} />
        <Route path="/bidang/:type" element={<Bidang />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </MainLayout>
  );
}

export default App;
