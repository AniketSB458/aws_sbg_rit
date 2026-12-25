import { motion, useReducedMotion } from 'framer-motion';
import {
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';

const LEARNING_DOMAINS = [
  {
    name: 'AWS Cloud',
    subtitle: 'Core compute, storage & networking',
    icon: Cloud,
    accent: 'text-[#FF9900]',
  },
  {
    name: 'Cloud Architecture',
    subtitle: 'Scalable & resilient system design',
    icon: Layers,
    accent: 'text-[#38BDF8]',
  },
  {
    name: 'Serverless Computing',
    subtitle: 'Event-driven functions & APIs',
    icon: Zap,
    accent: 'text-[#FF9900]',
  },
  {
    name: 'Artificial Intelligence',
    subtitle: 'Applied intelligent workflows',
    icon: Brain,
    accent: 'text-[#38BDF8]',
  },
  {
    name: 'Machine Learning',
    subtitle: 'Data pipelines & model exploration',
    icon: Cpu,
    accent: 'text-[#FF9900]',
  },
  {
    name: 'DevOps',
    subtitle: 'CI/CD, automation & containers',
    icon: GitBranch,
    accent: 'text-[#38BDF8]',
  },
  {
    name: 'Web Development',
    subtitle: 'Modern frontend & full-stack apps',
    icon: Code2,
    accent: 'text-[#FF9900]',
  },
  {
    name: 'Cloud Security',
    subtitle: 'IAM, least privilege & best practices',
    icon: ShieldCheck,
    accent: 'text-[#38BDF8]',
  },
  {
    name: 'Databases',
    subtitle: 'Relational & NoSQL data modeling',
    icon: Database,
    accent: 'text-[#FF9900]',
  },
  {
    name: 'Generative AI',
    subtitle: 'Foundation models & prompt apps',
    icon: Sparkles,
    accent: 'text-[#38BDF8]',
  },
];

export function DomainsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="domains"
      className="scroll-mt-24 w-full section-dark-backdrop py-20 sm:py-24 border-t border-white/8"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12"
        >
          <span
            className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#FF9900] mb-3"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Learning Interests &amp; Domains
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] mb-3">
            What We Build With
          </h2>
          <p className="text-base text-[#A7B3C5] leading-relaxed">
            Areas of cloud and modern software engineering our student members explore together
            through peer study groups, workshops, and campus prototypes.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {LEARNING_DOMAINS.map((domain, index) => {
            const Icon = domain.icon;
            return (
              <motion.article
                key={domain.name}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.42,
                  delay: prefersReducedMotion ? 0 : index * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group glass-card glass-card-hover p-3.5 sm:p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-105 group-hover:border-[#FF9900]/40 transition-all">
                    <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${domain.accent}`} aria-hidden="true" />
                  </div>
                  <h3 className="text-sm sm:text-[15px] font-bold text-[#F8FAFC] mb-1 leading-snug">
                    {domain.name}
                  </h3>
                  <p className="text-[11.5px] sm:text-xs text-[#A7B3C5] leading-relaxed">
                    {domain.subtitle}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
