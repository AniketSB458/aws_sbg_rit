import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Hammer, Lightbulb, Users } from 'lucide-react';

const PILLARS = [
  {
    number: '01',
    title: 'Learn',
    description: 'Hands-on cloud learning, guided sessions, and AWS fundamentals.',
    icon: BookOpen,
    accent: 'text-[#FF9900]',
    borderAccent: 'group-hover:border-[#FF9900]/45',
  },
  {
    number: '02',
    title: 'Build',
    description: 'Real-world projects, experimentation, and practical development.',
    icon: Hammer,
    accent: 'text-[#38BDF8]',
    borderAccent: 'group-hover:border-[#38BDF8]/45',
  },
  {
    number: '03',
    title: 'Collaborate',
    description: 'Work with students, share knowledge, and build together.',
    icon: Users,
    accent: 'text-[#FF9900]',
    borderAccent: 'group-hover:border-[#FF9900]/45',
  },
  {
    number: '04',
    title: 'Innovate',
    description: 'Explore emerging technologies and transform ideas into solutions.',
    icon: Lightbulb,
    accent: 'text-[#38BDF8]',
    borderAccent: 'group-hover:border-[#38BDF8]/45',
  },
];

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="scroll-mt-24 w-full section-secondary-backdrop py-20 sm:py-24 border-t border-white/8"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 sm:mb-14"
        >
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-3">
              <img
                src="/assets/web/builder-blue.png"
                alt=""
                aria-hidden="true"
                width={192}
                height={192}
                loading="lazy"
                className="w-9 h-9 object-contain shrink-0"
              />
              <span
                className="text-xs font-semibold uppercase tracking-[0.2em] text-[#38BDF8]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                About the Community
              </span>
            </div>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#F8FAFC] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              More Than a Club. A Community of Builders.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base sm:text-[17px] text-[#A7B3C5] leading-relaxed">
              AWS Student Builder Group at Rajarambapu Institute of Technology brings together
              passionate students who learn cloud technologies, collaborate on projects, explore
              innovation, and develop practical technical skills.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: prefersReducedMotion ? 0 : index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group glass-card glass-card-hover p-4 sm:p-6 flex flex-col justify-between ${pillar.borderAccent}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <span
                      className={`text-xs sm:text-sm font-bold tracking-wider ${pillar.accent}`}
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {pillar.number}
                    </span>
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                      <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${pillar.accent}`} aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="font-display text-base sm:text-xl font-bold text-[#F8FAFC] mb-1.5 sm:mb-2.5">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A7B3C5] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-white/8 flex items-center justify-between text-[10px] sm:text-[11px] uppercase tracking-widest text-[#A7B3C5]/70" style={{ fontFamily: 'var(--font-mono)' }}>
                  <span>RIT Builders</span>
                  <span className={pillar.accent}>0{index + 1}</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
