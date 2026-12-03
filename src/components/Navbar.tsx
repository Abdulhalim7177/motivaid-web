'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '@/data/content';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled || menuOpen
          ? 'bg-[#1A0A14]/85 backdrop-blur-md border-[#4A2339]'
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 h-[76px] flex items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-3 font-display font-bold text-2xl text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC2DB] rounded-lg"
          aria-label={`${SITE_CONFIG.name} home`}
        >
          <img
            src="/images/icon.png"
            alt="MotivAid logo"
            width={38}
            height={38}
            className="w-9 h-9 rounded-xl shadow-md shadow-[#FF4D94]/25"
          />
          <span>{SITE_CONFIG.name}</span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-[15px] text-[#E3BFD0]" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC2DB] rounded"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex items-center px-6 py-2.5 rounded-full font-semibold text-[15px] text-[#2A0A1B] bg-grad-pink shadow-[0_10px_28px_-8px_rgba(255,77,148,0.75)] hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-8px_rgba(255,77,148,0.95)] transition-all"
          >
            Partner with us
          </a>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <a
            href="#contact"
            className="inline-flex items-center px-4 py-2 rounded-full font-semibold text-sm text-[#2A0A1B] bg-grad-pink"
          >
            Partner
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="p-2 rounded-xl border border-[#4A2339] text-[#FCEFF5] hover:border-[#FF4D94] transition-colors"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-[#4A2339] bg-[#1A0A14]/95 px-6 py-4 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-2 text-base text-[#E3BFD0] hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
