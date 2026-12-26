import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { getRegisterLinkState } from '../lib/registerLink';

const NAV_ITEMS = [
  { href: '#home', id: 'home', label: 'Home' },
  { href: '#about', id: 'about', label: 'About' },
  { href: '#domains', id: 'domains', label: 'Domains' },
  { href: '#events', id: 'events', label: 'Events' },
  { href: '#team', id: 'team', label: 'Our Team' },
  { href: '#contact', id: 'contact', label: 'Contact' },
];

export function Header() {
  const register = getRegisterLinkState();
  const prefersReducedMotion = useReducedMotion();
  const [ritLogoFailed, setRitLogoFailed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean,
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto max-w-[1240px] rounded-2xl border transition-all duration-300 ${
          scrolled
            ? 'bg-[#050914]/88 backdrop-blur-xl border-white/15 shadow-[0_14px_38px_-12px_rgba(0,0,0,0.85)]'
            : 'bg-[#0A1220]/50 backdrop-blur-md border-white/10 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.5)]'
        }`}
      >
        <div className="px-3.5 sm:px-5 h-[56px] sm:h-[62px] flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand group: RIT logo | AWS logo + Student Builder Group */}
          <a
            href="#home"
            className="inline-flex items-center gap-2 sm:gap-2.5 min-h-[44px] min-w-0 text-[#F8FAFC] hover:text-white whitespace-nowrap group"
            aria-label={`${siteConfig.clubName} at ${siteConfig.institutionFull}`}
          >
            {siteConfig.ritLogoSrc && !ritLogoFailed ? (
              <img
                src={siteConfig.ritLogoSrc}
                alt={siteConfig.institutionFull}
                width={720}
                height={279}
                referrerPolicy="no-referrer"
                onError={() => setRitLogoFailed(true)}
                className="h-[18px] sm:h-[22px] w-auto object-contain rounded-[4px] bg-white/95 px-1 py-0.5 shrink-0"
              />
            ) : (
              <span className="text-[11px] sm:text-xs font-semibold text-[#A7B3C5] truncate max-w-[100px] sm:max-w-[180px]">
                {siteConfig.institutionShort}
              </span>
            )}

            <span aria-hidden="true" className="inline-block h-4 sm:h-5 w-px bg-white/20 shrink-0" />

            <span className="inline-flex items-center gap-1.5 sm:gap-2 min-w-0">
              <img
                src="/assets/web/club-logo.png"
                alt="AWS Student Builder Group logo"
                width={120}
                height={120}
                referrerPolicy="no-referrer"
                className="h-[20px] sm:h-[24px] w-auto object-contain rounded-[4px] bg-white/95 p-0.5 shrink-0"
              />
              <img
                src="/assets/web/aws-white.png"
                alt="AWS"
                width={360}
                height={215}
                referrerPolicy="no-referrer"
                className="h-[16px] sm:h-[20px] w-auto object-contain shrink-0 translate-y-[1px]"
              />
              <span className="text-[12px] sm:text-[14px] font-bold tracking-tight text-[#F8FAFC] truncate">
                Student Builder Group
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative inline-flex items-center min-h-[40px] px-3 text-[13.5px] font-medium transition-colors whitespace-nowrap group ${
                    isActive ? 'text-white' : 'text-[#A7B3C5] hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-3 right-3 bottom-1.5 h-[2px] rounded-full bg-[#FF9900] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right actions: Registration status / CTA + Mobile menu toggle */}
          <div className="flex items-center gap-2 shrink-0">
            {register.isOpen && register.href ? (
              <a
                href={register.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center justify-center min-h-[38px] px-4 py-1.5 rounded-xl bg-[#FF9900] hover:bg-[#E68A00] text-[#050914] text-xs sm:text-sm font-bold whitespace-nowrap btn-interactive shadow-[0_0_20px_-6px_rgba(255,153,0,0.6)]"
              >
                {register.label}
              </a>
            ) : siteConfig.registrationStatus === 'closed' ? (
              <span className="hidden sm:inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-full border border-white/15 bg-white/5 text-[#A7B3C5] text-xs font-medium whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF9900]" aria-hidden="true" />
                {register.label}
              </span>
            ) : (
              <span className="hidden sm:inline-flex items-center min-h-[34px] px-3 py-1 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8] text-xs font-medium whitespace-nowrap">
                {register.label}
              </span>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center min-w-[42px] min-h-[42px] rounded-xl text-[#F8FAFC] hover:bg-white/10 border border-white/10 btn-interactive"
            >
              {menuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Animated Mobile Drawer */}
        <AnimatePresence>
          {menuOpen ? (
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile navigation"
              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden overflow-hidden border-t border-white/10 px-4 pb-4 pt-2"
            >
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center justify-between min-h-[44px] px-3 rounded-xl text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-white/10 text-white border border-white/10'
                            : 'text-[#A7B3C5] hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive ? (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FF9900]" aria-hidden="true" />
                        ) : null}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between">
                {register.isOpen && register.href ? (
                  <a
                    href={register.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="w-full inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-xl bg-[#FF9900] hover:bg-[#E68A00] text-[#050914] text-sm font-bold"
                  >
                    {register.label}
                  </a>
                ) : (
                  <span className="text-xs text-[#A7B3C5] px-2">
                    Status: <strong className="text-white">{register.label}</strong>
                  </span>
                )}
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
