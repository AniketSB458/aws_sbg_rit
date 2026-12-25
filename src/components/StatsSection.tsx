import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { verifiedStats } from '../data/stats';

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion) {
      setDisplay(target);
      return;
    }

    let rafId = 0;
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, prefersReducedMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  const prefersReducedMotion = useReducedMotion();
  const confirmedStats = verifiedStats.filter(
    (stat): stat is typeof stat & { value: number } =>
      typeof stat.value === 'number' && Number.isFinite(stat.value),
  );

  // Hide unconfirmed metrics rather than displaying fake numbers
  if (confirmedStats.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Community Impact"
      className="w-full section-secondary-backdrop py-16 sm:py-20 border-t border-white/8"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            confirmedStats.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
          } gap-5`}
        >
          {confirmedStats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.45,
                delay: prefersReducedMotion ? 0 : index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-card p-6 text-center sm:text-left"
            >
              <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#FF9900] mb-1.5">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-base font-bold text-[#F8FAFC] mb-1">{stat.label}</div>
              <p className="text-xs text-[#A7B3C5] leading-relaxed">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
