'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ButtonColorful } from '@/components/ui/button-colorful';

const navLinks = [
  { label: 'Properties', href: '/properties' },
  { label: 'Agents', href: '/agents' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-xl border-b border-[#C9A35A]/20 shadow-[0_2px_24px_rgba(0,0,0,0.08)]'
            : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">

            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-0.5 group select-none"
              aria-label="Prestige Estates Home"
            >
              <span
                className="text-2xl font-bold tracking-[0.12em] transition-colors duration-300"
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  color: scrolled ? '#0F0F0F' : '#FFFFFF',
                }}
              >
                PRESTIGE
              </span>
              <span
                className="text-2xl font-bold tracking-[0.12em] ml-2"
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  color: '#C9A35A',
                }}
              >
                ESTATES
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <ul className="hidden lg:flex items-center gap-8" role="list">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || pathname.startsWith(link.href + '/');
                return (
                  <li key={link.href} className="relative">
                    <Link
                      href={link.href}
                      className={`relative text-sm font-medium tracking-widest uppercase transition-colors duration-300 py-1 group ${
                        isActive
                          ? 'text-[#1A5240]'
                          : scrolled
                          ? 'text-[#4B5563] hover:text-[#1A5240]'
                          : 'text-white/85 hover:text-white'
                      }`}
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {link.label}
                      <span
                        className={`absolute bottom-0 left-0 h-[2px] bg-[#C9A35A] transition-all duration-300 rounded-full ${
                          isActive ? 'w-full' : 'w-0 group-hover:w-full'
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Desktop CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/contact"
                className="px-5 py-2.5 text-xs font-semibold tracking-widest uppercase rounded-md border transition-all duration-300"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  borderColor: '#1A5240',
                  color: scrolled ? '#1A5240' : '#FFFFFF',
                  backgroundColor: 'transparent',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#1A5240';
                  e.currentTarget.style.color = '#FFFFFF';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = scrolled ? '#1A5240' : '#FFFFFF';
                }}
              >
                List Property
              </Link>
              <Link href="/book-viewing">
                <ButtonColorful
                  label="Book Viewing"
                  variant="gold"
                  className="px-5 h-9 text-xs tracking-widest uppercase"
                />
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              className="lg:hidden flex items-center justify-center w-10 h-10 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A5240] rounded-md"
              style={{ color: scrolled ? '#0F0F0F' : '#FFFFFF' }}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={22} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={22} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Full-Screen Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="fixed inset-0 z-40 flex flex-col"
            style={{ backgroundColor: '#FAF8F4' }}
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div className="h-20 flex-shrink-0" />
            <div className="h-[2px] w-full" style={{ background: 'linear-gradient(90deg, transparent, #C9A35A, transparent)' }} />

            <nav className="flex flex-col items-center justify-center flex-1 gap-2 px-6">
              {navLinks.map((link, index) => {
                const isActive = pathname === link.href || pathname.startsWith(link.href + '/');
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + index * 0.07, duration: 0.4, ease: 'easeOut' }}
                    className="w-full text-center"
                  >
                    <Link
                      href={link.href}
                      className={`inline-block py-3 text-3xl font-light tracking-[0.2em] uppercase transition-colors duration-300 ${
                        isActive ? 'text-[#1A5240]' : 'text-[#0F0F0F] hover:text-[#1A5240]'
                      }`}
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      {link.label}
                    </Link>
                    {isActive && (
                      <div className="mx-auto mt-1 h-[2px] w-12 rounded-full" style={{ backgroundColor: '#C9A35A' }} />
                    )}
                  </motion.div>
                );
              })}

              <motion.div
                className="flex flex-col sm:flex-row items-center gap-4 mt-10 w-full max-w-xs"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.4, ease: 'easeOut' }}
              >
                <Link
                  href="/contact"
                  className="w-full text-center px-6 py-3 text-xs font-semibold tracking-widest uppercase rounded-md border border-[#1A5240] text-[#1A5240] hover:bg-[#1A5240] hover:text-white transition-all duration-300"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  List Property
                </Link>
                <Link href="/book-viewing" className="w-full">
                  <ButtonColorful
                    label="Book Viewing"
                    variant="gold"
                    className="w-full px-6 h-11 text-xs tracking-widest uppercase"
                  />
                </Link>
              </motion.div>
            </nav>

            <div className="h-[1px] w-full" style={{ background: 'linear-gradient(90deg, transparent, #C9A35A40, transparent)' }} />

            <motion.p
              className="text-center py-6 text-xs tracking-[0.3em] uppercase"
              style={{ color: '#6B7280', fontFamily: "'Inter', sans-serif" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.4 }}
            >
              Where Luxury Meets Legacy
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
