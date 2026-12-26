import { ArrowUp, Instagram, Linkedin, Mail } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

function parseInstagramContact(url: string | null): { href: string; handle: string } | null {
  if (!url) return null;
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    const segment = parsed.pathname.replace(/^\/+|\/+$/g, '').split('/')[0];
    if (!segment) return null;
    const handle = segment.startsWith('@') ? segment : `@${segment}`;
    return { href: parsed.toString(), handle };
  } catch {
    return null;
  }
}

function parseLinkedinContact(url: string | null | undefined): { href: string; label: string } | null {
  if (!url) return null;
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    return { href: parsed.toString(), label: 'AWS Student Builder Group · RIT' };
  } catch {
    return null;
  }
}

function parseClubEmail(email: string | null): { href: string; address: string } | null {
  if (!email) return null;
  const trimmed = email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return null;
  return { href: `mailto:${trimmed}`, address: trimmed };
}

export function Footer() {
  const instagramContact = parseInstagramContact(siteConfig.officialContacts.instagramUrl);
  const linkedinContact = parseLinkedinContact(siteConfig.officialContacts.linkedinUrl);
  const emailContact = parseClubEmail(siteConfig.officialContacts.clubEmail);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#03060E] text-[#A7B3C5] pt-14 pb-8 border-t border-white/10">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 text-sm">
          {/* Column 1: Club Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {siteConfig.ritLogoSrc ? (
                <>
                  <img
                    src={siteConfig.ritLogoSrc}
                    alt={siteConfig.institutionFull}
                    width={720}
                    height={279}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-[22px] w-auto object-contain rounded-[4px] bg-white/95 px-1.5 py-0.5 shrink-0"
                  />
                  <span aria-hidden="true" className="h-4 w-px bg-white/20 shrink-0" />
                </>
              ) : null}
              <img
                src="/assets/web/club-logo.png"
                alt="AWS Student Builder Group logo"
                width={120}
                height={120}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-[22px] w-auto object-contain rounded-[4px] bg-white/95 p-0.5 shrink-0"
              />
              <img
                src="/assets/web/aws-white.png"
                alt="AWS"
                width={360}
                height={215}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-[20px] w-auto object-contain shrink-0 translate-y-[1px]"
              />
              <span className="font-display font-bold text-[#F8FAFC] text-base">
                {siteConfig.clubName}
              </span>
            </div>

            <p className="text-[#A7B3C5] max-w-md leading-relaxed">
              {siteConfig.institutionFull} ({siteConfig.institutionShort})
              <br />
              Student-led cloud learning and builder community.
            </p>

            {/* Compact Social Icon Row */}
            <div className="flex items-center gap-2.5 pt-1">
              {linkedinContact ? (
                <a
                  href={linkedinContact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Official LinkedIn"
                  className="w-9 h-9 rounded-xl glass-pill flex items-center justify-center text-[#A7B3C5] hover:text-[#38BDF8] hover:border-[#38BDF8]/45 transition-colors"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : (
                <span
                  title="LinkedIn profile coming soon"
                  aria-label="LinkedIn profile coming soon"
                  className="w-9 h-9 rounded-xl glass-pill flex items-center justify-center text-[#A7B3C5]/45 cursor-default"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </span>
              )}

              {instagramContact ? (
                <a
                  href={instagramContact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Official Instagram ${instagramContact.handle}`}
                  className="w-9 h-9 rounded-xl glass-pill flex items-center justify-center text-[#A7B3C5] hover:text-[#FF9900] hover:border-[#FF9900]/45 transition-colors"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : null}

              {emailContact ? (
                <a
                  href={emailContact.href}
                  aria-label={`Email ${emailContact.address}`}
                  className="w-9 h-9 rounded-xl glass-pill flex items-center justify-center text-[#A7B3C5] hover:text-[#FF9900] hover:border-[#FF9900]/45 transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3 space-y-3.5">
            <h3
              className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F8FAFC]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-y-2 gap-x-4">
              {[
                { href: '#home', label: 'Home' },
                { href: '#about', label: 'About' },
                { href: '#domains', label: 'Domains' },
                { href: '#events', label: 'Events' },
                { href: '#team', label: 'Our Team' },
                { href: '#gallery', label: 'Gallery' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center min-h-[28px] text-[#A7B3C5] hover:text-[#FF9900] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Official Profiles & Contact */}
          <div className="md:col-span-4 space-y-3.5">
            <h3
              className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F8FAFC]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              Connect &amp; Profiles
            </h3>
            <ul className="space-y-2.5">
              <li>
                {linkedinContact ? (
                  <a
                    href={linkedinContact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-pill px-3.5 py-2.5 rounded-xl flex items-center gap-3 text-[#F8FAFC] hover:border-[#38BDF8]/45 transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <span className="block text-[11px] uppercase tracking-wider text-[#A7B3C5]">
                        LinkedIn
                      </span>
                      <span className="block text-xs sm:text-sm font-medium truncate">
                        {linkedinContact.label}
                      </span>
                    </div>
                  </a>
                ) : (
                  <div className="glass-pill px-3.5 py-2.5 rounded-xl flex items-center gap-3 text-[#A7B3C5]">
                    <Linkedin className="w-4 h-4 text-[#38BDF8]/70 shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <span className="block text-[11px] uppercase tracking-wider text-[#A7B3C5]/75">
                        LinkedIn
                      </span>
                      <span className="block text-xs sm:text-sm text-[#A7B3C5]/80">
                        Official profile coming soon
                      </span>
                    </div>
                  </div>
                )}
              </li>

              {instagramContact ? (
                <li>
                  <a
                    href={instagramContact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-pill px-3.5 py-2.5 rounded-xl flex items-center gap-3 text-[#F8FAFC] hover:border-[#FF9900]/45 transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-[#FF9900] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <span className="block text-[11px] uppercase tracking-wider text-[#A7B3C5]">
                        Instagram
                      </span>
                      <span className="block text-xs sm:text-sm font-medium truncate">
                        {instagramContact.handle}
                      </span>
                    </div>
                  </a>
                </li>
              ) : null}

              {emailContact ? (
                <li>
                  <a
                    href={emailContact.href}
                    className="glass-pill px-3.5 py-2.5 rounded-xl flex items-center gap-3 text-[#F8FAFC] hover:border-[#FF9900]/45 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <span className="block text-[11px] uppercase tracking-wider text-[#A7B3C5]">
                        Email
                      </span>
                      <span className="block text-xs sm:text-sm font-medium truncate">
                        {emailContact.address}
                      </span>
                    </div>
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-xs text-[#A7B3C5]/80">
            <span>
              &copy; {new Date().getFullYear()} {siteConfig.clubName} · {siteConfig.institutionShort}
            </span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <a
              href="https://www.linkedin.com/in/aniketsb458"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F8FAFC]/85 font-medium hover:text-[#FF9900] underline decoration-white/20 hover:decoration-[#FF9900] underline-offset-4 transition-colors"
            >
              Website by 458TM &amp; Triquetrus
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="glass-pill inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-[#F8FAFC] hover:border-[#FF9900]/45 hover:text-[#FF9900] transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
