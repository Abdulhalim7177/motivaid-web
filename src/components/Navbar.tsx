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
          ? 'bg-[#1A0A14]/82 backdrop-blur-xl border-[#4A2339]'
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-[1160px] mx-auto px-6 sm:px-8 h-[76px] flex items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-3 font-display font-bold text-[22px] text-white tracking-tight"
          aria-label={`${SITE_CONFIG.name} home`}
        >
          <img
            src="/images/icon.png"
            alt="MotivAid logo"
            width={36}
            height={36}
            className="w-9 h-9 rounded-xl shadow-md shadow-[#FF4D94]/30"
          />
          <span>{SITE_CONFIG.name}</span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#E3BFD0]" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#download"
            className="px-4 py-2 rounded-full text-sm font-medium text-[#FCEFF5] hover:text-[#FFC2DB] transition-colors"
          >
            Get App
          </a>
          <a
            href="#contact"
            className="inline-flex items-center px-5 py-2.5 rounded-full font-semibold text-sm text-[#2A0A1B] bg-rose-gradient shadow-[0_10px_28px_-8px_rgba(255,77,148,0.75)] hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-8px_rgba(255,77,148,0.95)] transition-all"
          >
            Request Pilot
          </a>
        </div>

        <div className="flex items-center gap-2.5 md:hidden">
          <a
            href="#download"
            className="inline-flex items-center px-4 py-2 rounded-full font-semibold text-xs text-[#2A0A1B] bg-rose-gradient"
          >
            Get App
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
        <div className="md:hidden border-t border-[#4A2339] bg-[#1A0A14]/95 px-6 py-5 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-2 text-base text-[#E3BFD0] hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center py-3 rounded-full font-semibold text-sm text-[#2A0A1B] bg-rose-gradient"
          >
            Request Pilot
          </a>
        </div>
      )}
    </header>
  );
}
