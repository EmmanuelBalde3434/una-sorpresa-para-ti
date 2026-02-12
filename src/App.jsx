import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import Generator from './components/Generator';
import Proposal from './components/Proposal';
import Memories from './components/Memories';
import LoveLetter from './components/LoveLetter';

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Generator />} />
        <Route path="/proposal" element={<Proposal />} />
        <Route path="/memories" element={<Memories />} />
        <Route path="/letter" element={<LoveLetter />} />
      </Routes>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <div className="bg-[#fdf2f8] min-h-screen text-gray-800 font-sans">
        <div className="fixed inset-0 opacity-[0.05] pointer-events-none z-0" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`}}></div>
        
        <AnimatedRoutes />
      </div>
    </BrowserRouter>
  );
}