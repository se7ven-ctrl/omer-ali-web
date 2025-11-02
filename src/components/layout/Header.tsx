'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-dark/80 backdrop-blur-sm">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-white">
          Your Name
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <Link href="/on-track" className="text-muted hover:text-accent transition-colors">
            On Track
          </Link>
          <Link href="/off-track" className="text-muted hover:text-accent transition-colors">
            Off Track
          </Link>
          <Link href="/partnerships" className="text-muted hover:text-accent transition-colors">
            Partnerships
          </Link>
          <Link href="/calendar" className="text-muted hover:text-accent transition-colors">
            Calendar
          </Link>
          <Link href="/store" className="text-muted hover:text-accent transition-colors">
            Store
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-white"
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-dark py-4 md:hidden"
          >
            <div className="flex flex-col space-y-4 px-4">
              <Link href="/on-track" className="text-muted hover:text-accent transition-colors">
                On Track
              </Link>
              <Link href="/off-track" className="text-muted hover:text-accent transition-colors">
                Off Track
              </Link>
              <Link href="/partnerships" className="text-muted hover:text-accent transition-colors">
                Partnerships
              </Link>
              <Link href="/calendar" className="text-muted hover:text-accent transition-colors">
                Calendar
              </Link>
              <Link href="/store" className="text-muted hover:text-accent transition-colors">
                Store
              </Link>
            </div>
          </motion.div>
        )}
      </nav>
    </header>
  );
}
