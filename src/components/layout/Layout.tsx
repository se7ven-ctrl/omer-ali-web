'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './Header';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isLandscape, setIsLandscape] = useState(false);

  useEffect(() => {
    const checkOrientation = () => {
      setIsLandscape(window.innerWidth > window.innerHeight);
    };

    checkOrientation();
    window.addEventListener('resize', checkOrientation);

    return () => {
      window.removeEventListener('resize', checkOrientation);
    };
  }, []);

  return (
    <div className="min-h-screen bg-dark text-white">
      <AnimatePresence>
        {isLandscape && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-dark flex items-center justify-center"
          >
            <div className="text-center p-4">
              <h2 className="text-2xl font-bold mb-4">Please rotate your device</h2>
              <p className="text-muted">This experience is designed for portrait mode</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Header />
      <main className="relative">
        {children}
      </main>
    </div>
  );
}
