import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { clinicConfig } from '../data/clinicConfig';

const NAV_LINKS = [
  { href: '#doctors', id: 'doctors', label: 'Doctors' },
  { href: '#rate-card', id: 'rate-card', label: 'Treatments & Charges' },
  { href: '#reviews', id: 'reviews', label: 'Reviews' },
  { href: '#location', id: 'location', label: 'Visit Us' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => {
      const heroThreshold = Math.min(480, window.innerHeight * 0.55);
      setScrolled(window.scrollY > heroThreshold);
      if (window.scrollY < 200) {
        setActiveSection('');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return undefined;

    const sectionElements = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      Boolean
    );
    if (sectionElements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-5xl z-50">
      {/* Creative Dark Frosted-Ice Glass Dock */}
      <div
        className={`flex items-center justify-between h-14 sm:h-[62px] px-3.5 sm:px-5 rounded-2xl border backdrop-blur-2xl transition-all duration-300 ${
          scrolled || menuOpen
            ? 'bg-[#071930]/[0.92] border-sky-200/25 shadow-[0_12px_36px_rgba(7,25,48,0.35)]'
            : 'bg-[#071930]/75 border-sky-200/20 shadow-[0_8px_32px_rgba(7,25,48,0.25)]'
        }`}
      >
        {/* Left: Brand Logo */}
        <a
          href="#"
          onClick={closeMenu}
          className="flex items-center gap-2 sm:gap-2.5 group shrink-0 min-h-[44px] min-w-0"
          aria-label={`${clinicConfig.name} Home`}
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center shadow-sm shadow-sky-400/25 shrink-0">
            <svg
              className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#071930]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 3C4.5 3 3 5.2 3 8c0 2.6 1.2 4.5 1.8 6.8.5 2 1 5.2 2.4 5.2 1.1 0 1.6-1.8 2.2-3.4.4-1.1 1-1.6 1.6-1.6s1.2.5 1.6 1.6c.6 1.6 1.1 3.4 2.2 3.4 1.4 0 1.9-3.2 2.4-5.2.6-2.3 1.8-4.2 1.8-6.8 0-2.8-1.5-5-4-5-1.5 0-2.5.7-3.5 1.3C10.5 3.7 9.5 3 7 3z" />
            </svg>
          </div>
          <span className="font-heading font-bold text-[15px] sm:text-base lg:text-lg tracking-tight text-white whitespace-nowrap">
            {clinicConfig.name}
          </span>
        </a>

        {/* Center: Clean Nav Links with Scroll-Spy Active Pill */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-1.5 text-sm font-medium text-sky-100/90">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`px-3 py-1.5 rounded-xl transition-colors duration-200 whitespace-nowrap ${
                  isActive
                    ? 'bg-white/15 text-white'
                    : 'text-sky-100/90 hover:bg-white/10 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Icy-Blue Gradient WhatsApp Pill + Mobile Hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#book-whatsapp"
            className="hidden sm:inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-sky-400 to-blue-500 hover:opacity-95 text-[#071930] text-sm font-semibold px-4 min-h-[38px] rounded-full shadow-lg shadow-sky-400/25 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl text-white hover:bg-white/10 transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Matching Dark Frosted-Glass Slide-Down Mobile Menu */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!menuOpen}
        className={`md:hidden mt-2.5 grid transition-[grid-template-rows,opacity,transform] duration-300 ease-out ${
          menuOpen
            ? 'grid-rows-[1fr] opacity-100 translate-y-0'
            : 'grid-rows-[0fr] opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        <div className="overflow-hidden">
          <div className="bg-[#071930]/95 backdrop-blur-2xl text-white rounded-2xl border border-sky-200/20 shadow-2xl p-3 space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={isActive ? 'true' : undefined}
                  className={`flex items-center min-h-[46px] px-4 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white/15 text-white'
                      : 'text-sky-100 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="pt-2 border-t border-white/10 mt-1">
              <a
                href="#book-whatsapp"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 w-full min-h-[48px] bg-gradient-to-r from-sky-400 to-blue-500 text-[#071930] font-semibold text-sm px-5 rounded-full shadow-lg shadow-sky-400/25 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
