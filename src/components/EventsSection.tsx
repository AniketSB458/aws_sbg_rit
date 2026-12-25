import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Calendar, MapPin, X } from 'lucide-react';
import {
  EVENT_CATEGORIES,
  clubEvents,
  type ClubEvent,
  type EventCategory,
} from '../data/events';

export function EventsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<'All' | EventCategory>('All');
  const [activeEvent, setActiveEvent] = useState<ClubEvent | null>(null);

  const filteredEvents =
    selectedCategory === 'All'
      ? clubEvents
      : clubEvents.filter((event) => event.category === selectedCategory);

  useEffect(() => {
    if (!activeEvent) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveEvent(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeEvent]);

  return (
    <section
      id="events"
      className="scroll-mt-24 w-full section-secondary-backdrop py-20 sm:py-24 border-t border-white/8"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span
              className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#FF9900] mb-3"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              Events &amp; Activities
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] mb-3">
              Where Learning Meets Experience
            </h2>
            <p className="text-base text-[#A7B3C5] leading-relaxed">
              Workshops, cloud sessions, hackathons, technical talks, and community activities at
              RIT. Upcoming schedules are updated here as they are confirmed.
            </p>
          </div>

          {/* Category Filters */}
          <div
            role="group"
            aria-label="Filter events by category"
            className="flex flex-wrap items-center gap-2"
          >
            {(['All', ...EVENT_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={active}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#FF9900] text-[#050914] border-[#FF9900] font-bold'
                      : 'bg-white/5 text-[#A7B3C5] border-white/10 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Events Grid */}
        {filteredEvents.length === 0 ? (
          <div className="glass-card p-10 text-center">
            <p className="text-base font-semibold text-[#F8FAFC] mb-1">
              No {selectedCategory.toLowerCase()} scheduled yet
            </p>
            <p className="text-sm text-[#A7B3C5]">
              Check back soon or switch to another category to view upcoming events.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-6">
            {filteredEvents.map((event, index) => (
              <motion.article
                key={event.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group glass-card glass-card-hover overflow-hidden flex flex-col"
              >
                <div className="relative h-32 sm:h-52 md:h-60 overflow-hidden bg-[#050914]">
                  <img
                    src={event.image}
                    alt={event.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0A1220] via-[#0A1220]/30 to-transparent"
                  />
                  <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <span className="glass-pill px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold text-[#FF9900]">
                      {event.category}
                    </span>
                    {event.isPlaceholder ? (
                      <span className="glass-pill px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-medium text-[#38BDF8]">
                        Coming Soon
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="p-3.5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] sm:text-xs text-[#A7B3C5] mb-2 sm:mb-3" style={{ fontFamily: 'var(--font-mono)' }}>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#38BDF8]" aria-hidden="true" />
                        {event.date}
                      </span>
                      <span className="hidden sm:inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#FF9900]" aria-hidden="true" />
                        {event.location}
                      </span>
                    </div>

                    <h3 className="font-display text-sm sm:text-xl font-bold text-[#F8FAFC] mb-1.5 sm:mb-2 leading-snug">
                      {event.title}
                    </h3>
                    <p className="text-[11.5px] sm:text-sm text-[#A7B3C5] leading-relaxed mb-3 sm:mb-5 line-clamp-3 sm:line-clamp-none">
                      {event.shortDescription}
                    </p>
                  </div>

                  <div className="pt-2.5 sm:pt-4 border-t border-white/10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setActiveEvent(event)}
                      className="inline-flex items-center gap-1 sm:gap-1.5 text-xs sm:text-sm font-semibold text-[#FF9900] hover:text-[#FFB84D] transition-colors"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Event Details Modal */}
      <AnimatePresence>
        {activeEvent ? (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
            onClick={() => setActiveEvent(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="event-modal-title"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card max-w-lg w-full overflow-hidden bg-[#0A1220]/95 border-white/15"
            >
              <div className="relative h-48 bg-[#050914]">
                <img
                  src={activeEvent.image}
                  alt={activeEvent.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveEvent(null)}
                  aria-label="Close event details"
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 border border-white/20 text-white flex items-center justify-center hover:bg-black/80"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="glass-pill px-3 py-1 rounded-full text-xs font-semibold text-[#FF9900]">
                    {activeEvent.category}
                  </span>
                  <span className="text-xs text-[#A7B3C5]" style={{ fontFamily: 'var(--font-mono)' }}>
                    {activeEvent.date}
                  </span>
                </div>
                <h3 id="event-modal-title" className="font-display text-2xl font-bold text-[#F8FAFC]">
                  {activeEvent.title}
                </h3>
                <p className="text-sm text-[#A7B3C5] leading-relaxed">
                  {activeEvent.details}
                </p>
                <div className="pt-2 flex items-center justify-between text-xs text-[#A7B3C5] border-t border-white/10">
                  <span>Location: {activeEvent.location}</span>
                  <button
                    type="button"
                    onClick={() => setActiveEvent(null)}
                    className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white font-semibold"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
