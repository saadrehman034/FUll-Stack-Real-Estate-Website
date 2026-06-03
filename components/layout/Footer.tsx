'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Globe, MessageCircle, Link2, Share2, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';

const propertiesLinks = [
  { label: 'Villas', href: '/properties?type=villa' },
  { label: 'Penthouses', href: '/properties?type=penthouse' },
  { label: 'Mansions', href: '/properties?type=mansion' },
  { label: 'Estates', href: '/properties?type=estate' },
  { label: 'New Listings', href: '/properties?filter=new' },
];

const companyLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Our Agents', href: '/agents' },
  { label: 'Careers', href: '/careers' },
  { label: 'Press', href: '/press' },
];

const socialLinks = [
  { label: 'Instagram', href: 'https://instagram.com', icon: Globe },
  { label: 'Twitter / X', href: 'https://twitter.com', icon: MessageCircle },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: Link2 },
  { label: 'Facebook', href: 'https://facebook.com', icon: Share2 },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [subscribing, setSubscribing] = useState(false);

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || subscribing) return;
    setSubscribing(true);
    await new Promise((r) => setTimeout(r, 700));
    setSubscribed(true);
    setSubscribing(false);
    setEmail('');
  }

  return (
    <footer
      style={{ background: 'linear-gradient(135deg, #0D2B1D 0%, #1A5240 60%, #0D2B1D 100%)' }}
      aria-label="Site footer"
    >
      {/* Top gold accent divider */}
      <div className="h-[2px] w-full" style={{ background: 'linear-gradient(90deg, transparent, #C9A35A, transparent)' }} />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">

          {/* Column 1: Brand (wider) */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-0.5 group mb-4"
              aria-label="Prestige Estates Home"
            >
              <span
                className="text-xl font-bold tracking-[0.15em] text-white group-hover:text-[#E0C07A] transition-colors duration-300"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                PRESTIGE
              </span>
              <span
                className="text-xl font-bold tracking-[0.15em] ml-1.5"
                style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#C9A35A' }}
              >
                ESTATES
              </span>
            </Link>

            <p className="text-sm italic mb-5" style={{ color: '#C9A35A', fontFamily: "'Playfair Display', Georgia, serif" }}>
              Where Luxury Meets Legacy
            </p>

            <p className="text-sm leading-relaxed mb-8 max-w-xs" style={{ color: 'rgba(255,255,255,0.55)', fontFamily: "'Inter', sans-serif" }}>
              Curating the world&apos;s most distinguished properties for discerning clients who expect nothing less than perfection.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 mb-8" role="list" aria-label="Social media links">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex items-center justify-center w-9 h-9 rounded-lg transition-all duration-300"
                  style={{
                    border: '1px solid rgba(201,163,90,0.25)',
                    color: 'rgba(255,255,255,0.55)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#C9A35A';
                    e.currentTarget.style.color = '#C9A35A';
                    e.currentTarget.style.backgroundColor = 'rgba(201,163,90,0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(201,163,90,0.25)';
                    e.currentTarget.style.color = 'rgba(255,255,255,0.55)';
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>

            {/* Newsletter */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] mb-3" style={{ color: '#C9A35A' }}>
                Market Insights
              </p>
              {subscribed ? (
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  ✓ You&apos;re subscribed. Welcome!
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    required
                    className="flex-1 text-xs px-3 py-2.5 rounded-lg outline-none"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(201,163,90,0.25)',
                      color: '#FFFFFF',
                      fontFamily: "'Inter', sans-serif",
                    }}
                  />
                  <button
                    type="submit"
                    disabled={subscribing}
                    className="flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-200 flex-shrink-0"
                    style={{
                      background: 'linear-gradient(135deg, #C9A35A, #A07E38)',
                      color: '#FFFFFF',
                    }}
                    aria-label="Subscribe"
                  >
                    {subscribing ? (
                      <div className="w-3 h-3 border border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <ArrowRight size={15} />
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Column 2: Properties */}
          <div className="lg:col-span-2">
            <h3
              className="text-xs font-semibold tracking-[0.25em] uppercase mb-6"
              style={{ color: '#C9A35A', fontFamily: "'Inter', sans-serif" }}
            >
              Properties
            </h3>
            <div className="h-[1px] w-8 mb-6" style={{ background: 'linear-gradient(90deg, #C9A35A, transparent)' }} />
            <ul className="space-y-3.5" role="list">
              {propertiesLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm transition-all duration-200 inline-block group flex items-center gap-1"
                    style={{ color: 'rgba(255,255,255,0.55)', fontFamily: "'Inter', sans-serif" }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#FFFFFF'; e.currentTarget.style.paddingLeft = '4px'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.55)'; e.currentTarget.style.paddingLeft = '0'; }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="lg:col-span-2">
            <h3
              className="text-xs font-semibold tracking-[0.25em] uppercase mb-6"
              style={{ color: '#C9A35A', fontFamily: "'Inter', sans-serif" }}
            >
              Company
            </h3>
            <div className="h-[1px] w-8 mb-6" style={{ background: 'linear-gradient(90deg, #C9A35A, transparent)' }} />
            <ul className="space-y-3.5" role="list">
              {companyLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm transition-all duration-200 inline-block"
                    style={{ color: 'rgba(255,255,255,0.55)', fontFamily: "'Inter', sans-serif" }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#FFFFFF'; e.currentTarget.style.paddingLeft = '4px'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.55)'; e.currentTarget.style.paddingLeft = '0'; }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-4">
            <h3
              className="text-xs font-semibold tracking-[0.25em] uppercase mb-6"
              style={{ color: '#C9A35A', fontFamily: "'Inter', sans-serif" }}
            >
              Contact
            </h3>
            <div className="h-[1px] w-8 mb-6" style={{ background: 'linear-gradient(90deg, #C9A35A, transparent)' }} />
            <address className="not-italic space-y-5">
              <div className="flex items-start gap-3">
                <div
                  className="flex items-center justify-center w-8 h-8 rounded-lg flex-shrink-0 mt-0.5"
                  style={{ backgroundColor: 'rgba(201,163,90,0.12)', border: '1px solid rgba(201,163,90,0.2)' }}
                >
                  <MapPin size={13} style={{ color: '#C9A35A' }} aria-hidden="true" />
                </div>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)', fontFamily: "'Inter', sans-serif" }}>
                  1 Mayfair Square,<br />
                  London, W1K 6TQ,<br />
                  United Kingdom
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div
                  className="flex items-center justify-center w-8 h-8 rounded-lg flex-shrink-0"
                  style={{ backgroundColor: 'rgba(201,163,90,0.12)', border: '1px solid rgba(201,163,90,0.2)' }}
                >
                  <Phone size={13} style={{ color: '#C9A35A' }} aria-hidden="true" />
                </div>
                <a
                  href="tel:+442071234567"
                  className="text-sm transition-colors duration-200"
                  style={{ color: 'rgba(255,255,255,0.55)', fontFamily: "'Inter', sans-serif" }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#FFFFFF'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.55)'; }}
                >
                  +44 (0) 207 123 4567
                </a>
              </div>

              <div className="flex items-center gap-3">
                <div
                  className="flex items-center justify-center w-8 h-8 rounded-lg flex-shrink-0"
                  style={{ backgroundColor: 'rgba(201,163,90,0.12)', border: '1px solid rgba(201,163,90,0.2)' }}
                >
                  <Mail size={13} style={{ color: '#C9A35A' }} aria-hidden="true" />
                </div>
                <a
                  href="mailto:enquiries@prestigeestates.com"
                  className="text-sm transition-colors duration-200 break-all"
                  style={{ color: 'rgba(255,255,255,0.55)', fontFamily: "'Inter', sans-serif" }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#FFFFFF'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.55)'; }}
                >
                  enquiries@prestigeestates.com
                </a>
              </div>
            </address>

            {/* CTA */}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider text-white transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, #C9A35A, #A07E38)',
                boxShadow: '0 4px 12px rgba(201,163,90,0.25)',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 6px 20px rgba(201,163,90,0.4)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 4px 12px rgba(201,163,90,0.25)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              Get in Touch
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* Gold divider */}
      <div className="h-[1px] w-full" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,163,90,0.4), transparent)' }} />

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs tracking-wide" style={{ color: 'rgba(255,255,255,0.35)', fontFamily: "'Inter', sans-serif" }}>
            &copy; {currentYear} Prestige Estates. All rights reserved.
          </p>
          <nav aria-label="Legal links">
            <ul className="flex items-center gap-1 text-xs" style={{ color: 'rgba(255,255,255,0.35)' }} role="list">
              <li>
                <Link
                  href="/privacy-policy"
                  className="px-2 py-1 transition-colors duration-200 hover:text-white"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Privacy Policy
                </Link>
              </li>
              <li className="select-none" aria-hidden="true" style={{ color: 'rgba(201,163,90,0.3)' }}>|</li>
              <li>
                <Link
                  href="/terms"
                  className="px-2 py-1 transition-colors duration-200 hover:text-white"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
