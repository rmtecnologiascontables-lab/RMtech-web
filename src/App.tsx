/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Solutions from './components/Solutions';
import Services from './components/Services';
import Industries from './components/Industries';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import SplashPage from './components/SplashPage';
import LittleTechBot from './components/LittleTechBot';

import { LanguageProvider } from './context/LanguageContext';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <LanguageProvider>
      <AnimatePresence mode="wait">
        {showSplash ? (
          <SplashPage key="splash" onComplete={() => setShowSplash(false)} />
        ) : (
          <div key="main-content" className="min-h-screen bg-brand-dark flex flex-col">
            <Navbar />
            <main className="flex-grow">
              <Hero />
              <Solutions />
              <Services />
              <Industries />
              <About />
              <Contact />
            </main>
            <Footer />
            <ScrollToTop />
            <LittleTechBot />
          </div>
        )}
      </AnimatePresence>
    </LanguageProvider>
  );
}
