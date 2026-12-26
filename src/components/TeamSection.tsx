import { motion, useReducedMotion } from 'framer-motion';
import { Github, Instagram, Linkedin } from 'lucide-react';
import { teamMembers, type TeamMember } from '../data/teamMembers';

function SocialLinks({ member }: { member: TeamMember }) {
  const links = [
    { href: member.linkedin, label: `${member.name} on LinkedIn`, icon: Linkedin },
    { href: member.github, label: `${member.name} on GitHub`, icon: Github },
    { href: member.instagram, label: `${member.name} on Instagram`, icon: Instagram },
  ].filter((item) => Boolean(item.href && item.href.trim()));

  if (links.length === 0) return null;

  return (
    <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/10">
      {links.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#A7B3C5] hover:text-[#FF9900] hover:border-[#FF9900]/40 transition-colors"
          >
            <Icon className="w-4 h-4" aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}

export function TeamSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="team"
      className="scroll-mt-24 w-full section-dark-backdrop py-20 sm:py-24 border-t border-white/8"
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
              className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#38BDF8] mb-3"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              Our Team
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] mb-3">
              The People Behind the Builds
            </h2>
            <p className="text-base text-[#A7B3C5] leading-relaxed">
              Meet the passionate minds driving AWS Student Builder Group at RIT.
            </p>
          </div>
        </motion.div>

        {/* Unified Team Grid (Compact Cards including President) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {teamMembers.map((member, index) => (
            <motion.article
              key={member.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.45,
                delay: prefersReducedMotion ? 0 : (index % 5) * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group glass-card glass-card-hover overflow-hidden flex flex-col ${
                member.featured
                  ? 'border-[#FF9900]/45 hover:border-[#FF9900]/75'
                  : 'border-white/12 hover:border-[#38BDF8]/40'
              }`}
            >
              <div className="relative h-40 sm:h-44 overflow-hidden bg-[#050914]">
                <img
                  src={member.image}
                  alt={`${member.name} — ${member.role}`}
                  loading="lazy"
                  style={
                    member.imagePosition
                      ? { objectPosition: member.imagePosition }
                      : undefined
                  }
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#050914] via-[#050914]/20 to-transparent"
                />
                <span className="absolute bottom-2.5 left-2.5 right-2.5 w-fit max-w-[calc(100%-1.25rem)] truncate glass-pill px-2 py-0.5 rounded-md text-[10.5px] font-semibold text-[#FF9900]">
                  {member.role}
                </span>
              </div>

              <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-sm sm:text-[15px] font-bold text-[#F8FAFC] mb-0.5 leading-snug">
                    {member.name}
                  </h3>
                  <p className="text-[11.5px] text-[#A7B3C5] leading-snug line-clamp-2">
                    {member.department}
                  </p>
                  <p
                    className="text-[10.5px] text-[#38BDF8] mt-1"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {member.year}
                  </p>
                </div>

                <SocialLinks member={member} />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
