import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { galleryItems } from '../data/gallery';

export function GallerySection() {
  const prefersReducedMotion = useReducedMotion();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeItem = lightboxIndex !== null ? galleryItems[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % galleryItems.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + galleryItems.length) % galleryItems.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  return (
    <section
      id="gallery"
      className="scroll-mt-24 w-full section-secondary-backdrop py-20 sm:py-24 border-t border-white/8"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <span
              className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#FF9900] mb-3"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              Gallery
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] mb-3">
              Moments That Make Us
            </h2>
            <p className="text-base text-[#A7B3C5] leading-relaxed">
              Snapshots from workshops, team sessions, student collaboration, and project
              demonstrations across the RIT campus.
            </p>
          </div>
          <p
            className="text-xs text-[#A7B3C5]/80 glass-pill px-3.5 py-2 rounded-xl self-start md:self-auto"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Click any frame to inspect
          </p>
        </motion.div>

        {/* Responsive 2-Col Mobile / Bento Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 auto-rows-[160px] sm:auto-rows-[240px]">
          {galleryItems.map((item, index) => {
            const spanClass =
              item.span === 'wide'
                ? 'col-span-2 lg:col-span-2'
                : item.span === 'tall'
                  ? 'sm:row-span-2'
                  : '';
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group relative glass-card overflow-hidden text-left cursor-pointer ${spanClass}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#050914]/90 via-[#050914]/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
                />
                <div className="absolute top-3 right-3 sm:top-3.5 sm:right-3.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full glass-pill flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                </div>
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4">
                  <span
                    className="block text-[9.5px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#38BDF8] mb-0.5 truncate"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {item.category}
                  </span>
                  <h3 className="font-display text-xs sm:text-lg font-bold text-[#F8FAFC] leading-snug">
                    {item.title}
                  </h3>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null ? (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
            onClick={() => setLightboxIndex(null)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label={activeItem.title}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full glass-card overflow-hidden bg-[#0A1220]/95"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/60 border border-white/20 text-white flex items-center justify-center hover:bg-black/85"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="relative aspect-[16/10] bg-[#050914]">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="w-full h-full object-contain"
                />

                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + galleryItems.length) % galleryItems.length,
                    )
                  }
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 border border-white/20 text-white flex items-center justify-center hover:bg-black/85"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % galleryItems.length)
                  }
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 border border-white/20 text-white flex items-center justify-center hover:bg-black/85"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-white/10">
                <div>
                  <span
                    className="text-xs font-semibold uppercase tracking-wider text-[#FF9900]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {activeItem.category}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                    {activeItem.title}
                  </h3>
                  <p className="text-sm text-[#A7B3C5] mt-0.5">{activeItem.caption}</p>
                </div>
                <span
                  className="text-xs text-[#A7B3C5] shrink-0"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {lightboxIndex + 1} / {galleryItems.length}
                </span>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
