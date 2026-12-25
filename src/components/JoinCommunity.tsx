import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Instagram, Minus, Plus } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { getRegisterLinkState } from '../lib/registerLink';

const FAQS = [
  {
    q: 'Do I need AWS or cloud experience to join?',
    a: 'No. Beginners are welcome, and no prior AWS experience is required. We start with core fundamentals and learn together through hands-on sessions.',
  },
  {
    q: 'Who is this recruitment round for?',
    a: 'Only first & second-year RIT students are eligible. All branches are welcome, including non-technical departments.',
  },
  {
    q: 'How are roles and responsibilities assigned?',
    a: 'Roles and responsibilities are assigned based on the interview and each student’s individual contribution.',
  },
  {
    q: 'How does registration work?',
    a:
      siteConfig.registrationStatus === 'closed'
        ? 'Registrations for this recruitment round are closed. Thank you to everyone who applied.'
        : 'Clicking any Register button opens our official Google Form directly. There is no coding test or fee.',
  },
  {
    q: 'What happens after I submit the form?',
    a: 'The student recruitment team reviews applications and emails applicants about the next steps.',
  },
];

export function JoinCommunity() {
  const register = getRegisterLinkState();
  const prefersReducedMotion = useReducedMotion();
  const instagramUrl = siteConfig.officialContacts.instagramUrl;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <>
      {/* Preserved FAQ Section in Dark Glassmorphism */}
      <section
        id="faq"
        className="scroll-mt-24 w-full section-dark-backdrop py-20 sm:py-24 border-t border-white/8"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4 space-y-5">
              <div>
                <span
                  className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#38BDF8] mb-3"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  FAQ
                </span>
                <h2 className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] mb-3">
                  Frequently asked questions
                </h2>
                <p className="text-sm sm:text-base text-[#A7B3C5] leading-relaxed">
                  Straight answers about joining the group at RIT.
                </p>
              </div>

              <div className="glass-card p-4">
                <img
                  src="/assets/web/teams.png"
                  alt=""
                  aria-hidden="true"
                  width={960}
                  height={540}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block object-contain rounded-lg"
                />
              </div>

              {siteConfig.verifiedContact ? (
                <div className="glass-card p-5">
                  <h3 className="text-sm font-bold text-[#F8FAFC] mb-1.5">
                    Verified organizer contact
                  </h3>
                  <a
                    href={siteConfig.verifiedContact.href}
                    className="text-sm font-medium text-[#FF9900] underline decoration-[#FF9900] underline-offset-4 hover:text-[#FFB84D]"
                  >
                    {siteConfig.verifiedContact.label}
                  </a>
                </div>
              ) : null}
            </div>

            <div className="lg:col-span-8 space-y-3">
              {FAQS.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <div key={item.q} className="glass-card overflow-hidden">
                    <button
                      type="button"
                      onClick={() => toggleFaq(index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 min-h-[56px] flex items-center justify-between gap-4 text-left hover:bg-white/[0.04] transition-colors cursor-pointer"
                    >
                      <span className="text-base font-bold text-[#F8FAFC] leading-snug">
                        {item.q}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#FF9900]/15 border-[#FF9900]/50 text-[#FF9900]'
                            : 'bg-white/5 border-white/12 text-[#A7B3C5]'
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={`faq-answer-${index}`}
                          initial={
                            prefersReducedMotion
                              ? false
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={
                            prefersReducedMotion
                              ? undefined
                              : { opacity: 0, height: 0 }
                          }
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 sm:px-6 pb-5 pt-1 border-t border-white/8 text-sm sm:text-base text-[#A7B3C5] leading-relaxed">
                            {item.a}
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Wide Cinematic Glass CTA Section */}
      <section
        id="contact"
        className="scroll-mt-24 w-full section-secondary-backdrop py-20 sm:py-24 border-t border-white/8"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative glass-card overflow-hidden p-8 sm:p-12 lg:p-16 border-white/15 bg-gradient-to-br from-[#FF9900]/[0.1] via-[#0A1220]/90 to-[#38BDF8]/[0.1]"
          >
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#FF9900]/15 blur-3xl pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#38BDF8]/15 blur-3xl pointer-events-none"
            />

            <div className="relative z-10 max-w-3xl mx-auto text-center">
              <span
                className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#FF9900] mb-4"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {siteConfig.recruitmentRound} · {siteConfig.institutionShort}
              </span>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#F8FAFC] mb-4"
                style={{ textWrap: 'balance' }}
              >
                Your Journey as a Builder Starts Here.
              </h2>
              <p className="text-base sm:text-lg text-[#A7B3C5] leading-relaxed mb-8">
                Learn together. Experiment fearlessly. Build something meaningful.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                {register.isOpen && register.href ? (
                  <a
                    href={register.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-xl bg-[#FF9900] hover:bg-[#E68A00] text-[#050914] text-sm sm:text-base font-bold whitespace-nowrap btn-interactive shadow-[0_0_32px_-8px_rgba(255,153,0,0.65)]"
                  >
                    <span>Join the Community</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl border border-white/15 bg-white/5 text-[#A7B3C5] text-sm sm:text-base font-semibold whitespace-nowrap">
                    <span className="w-2 h-2 rounded-full bg-[#FF9900]" aria-hidden="true" />
                    <span>{register.label}</span>
                  </span>
                )}

                {instagramUrl ? (
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-pill inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl text-[#F8FAFC] hover:bg-white/12 hover:border-white/25 text-sm sm:text-base font-semibold whitespace-nowrap btn-interactive"
                  >
                    <Instagram className="w-4 h-4 text-[#FF9900]" aria-hidden="true" />
                    <span>Follow Us on Instagram</span>
                  </a>
                ) : null}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
