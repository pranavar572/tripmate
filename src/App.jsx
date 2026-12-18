
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Explore from './pages/Explore';
import DestinationDetails from './pages/DestinationDetails';
import HowToReach from './pages/HowToReach';
import Wishlist from './pages/Wishlist';
import Footer from './components/Footer';

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destination/:id" element={<DestinationDetails />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/how-to-reach/:id" element={<HowToReach />} />
        <Route path="/wishlist" element={<Wishlist />} />
      </Routes>
       <Footer />
    </BrowserRouter>
  );
}

export default App;
