import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Cloud, Cpu, Globe, Sparkles, Terminal, Users } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { getRegisterLinkState } from '../lib/registerLink';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);
  const register = getRegisterLinkState();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);

  // Subtle atmospheric particle network on canvas
  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const PARTICLE_COUNT = 38;
    const particles: Particle[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * (width || 1200),
        y: Math.random() * (height || 800),
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.24,
        r: Math.random() * 1.8 + 0.8,
        alpha: Math.random() * 0.45 + 0.2,
      });
    }

    const render = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(render);
        return;
      }
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = i % 4 === 0 ? `rgba(255, 153, 0, ${p.alpha})` : `rgba(56, 189, 248, ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 135) * 0.12})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener('resize', resize);
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.11,
        delayChildren: prefersReducedMotion ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full flex items-center overflow-hidden bg-[#050914] pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Background Video + Fallback Poster + Parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: videoY }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <img
          src="/assets/hero-poster.svg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {!videoFailed ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="/assets/hero-poster.svg"
            onError={() => setVideoFailed(true)}
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          >
            <source src="/videos/hero-bg.mp4" type="video/mp4" />
          </video>
        ) : null}
      </motion.div>

      {/* Dark Navy Gradient Overlays & Atmospheric Lighting */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-b from-[#050914]/85 via-[#050914]/65 to-[#050914]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-[radial-gradient(60%_50%_at_20%_25%,rgba(56,189,248,0.16)_0%,rgba(5,9,20,0)_70%),radial-gradient(45%_45%_at_82%_68%,rgba(255,153,0,0.13)_0%,rgba(5,9,20,0)_70%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 z-[1] bg-tech-grid opacity-55" />

      {/* Particle Network Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 z-[2] w-full h-full pointer-events-none"
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-[1240px] w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Hero Copy & CTAs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3 mb-5">
              <span
                className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#FF9900]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                AWS STUDENT BUILDER GROUP · {siteConfig.institutionShort}
              </span>
              <span className="glass-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-medium text-[#38BDF8]">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                Student-Led Cloud Community
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-display text-[38px] sm:text-[54px] lg:text-[64px] font-extrabold tracking-tight text-[#F8FAFC] leading-[1.06] mb-5"
              style={{ textWrap: 'balance' }}
            >
              Dream. Build. Deploy.{' '}
              <span className="block mt-1 bg-gradient-to-r from-[#FF9900] via-[#FFB84D] to-[#38BDF8] bg-clip-text text-transparent">
                The Future Starts Here.
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-[#A7B3C5] leading-relaxed max-w-[58ch] mb-8"
            >
              Empowering RIT students to explore cloud computing, build real-world solutions, and
              become the next generation of technology innovators with Amazon Web Services.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3.5 mb-7">
              <a
                href="#about"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#FF9900] hover:bg-[#E68A00] text-[#050914] text-sm sm:text-base font-bold whitespace-nowrap btn-interactive shadow-[0_0_32px_-8px_rgba(255,153,0,0.65)]"
              >
                <span>Explore Our Community</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#team"
                className="glass-pill inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl text-[#F8FAFC] hover:bg-white/12 hover:border-white/25 text-sm sm:text-base font-semibold whitespace-nowrap btn-interactive"
              >
                <Users className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                <span>Meet Our Team</span>
              </a>
            </motion.div>

            {/* Preserved Registration Status Indicator */}
            <motion.div variants={itemVariants}>
              {register.isOpen && register.href ? (
                <a
                  href={register.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 glass-pill px-4 py-2.5 rounded-xl text-xs sm:text-sm text-[#F8FAFC] hover:border-[#FF9900]/50 transition-colors"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                  <span>
                    {siteConfig.recruitmentRound} is open —{' '}
                    <strong className="text-[#FF9900]">Apply via Google Forms</strong>
                    {siteConfig.deadlineIst ? ` (Closes ${siteConfig.deadlineIst})` : ''}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FF9900]" aria-hidden="true" />
                </a>
              ) : siteConfig.registrationStatus === 'closed' ? (
                <div
                  role="status"
                  className="inline-flex items-center gap-3 rounded-xl border border-white/12 border-l-4 border-l-[#FF9900] bg-[#0A1220]/85 backdrop-blur-md px-4 py-3 text-xs sm:text-sm"
                >
                  <div>
                    <p className="font-semibold text-[#F8FAFC]">Registrations Closed</p>
                    <p className="text-[#A7B3C5]">
                      Thank you for your interest in {siteConfig.clubName} at {siteConfig.institutionShort}.
                    </p>
                  </div>
                </div>
              ) : (
                <div
                  role="status"
                  className="inline-flex items-center gap-2.5 glass-pill px-4 py-2.5 rounded-xl text-xs sm:text-sm text-[#A7B3C5]"
                >
                  <span className="w-2 h-2 rounded-full bg-[#38BDF8]" aria-hidden="true" />
                  <span>{register.label}</span>
                </div>
              )}
            </motion.div>
          </motion.div>

          {/* Right Column: Layered Glassmorphism Cloud Visual & Floating Cards (Desktop) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 hidden md:block"
          >
            <div className="relative w-full h-[390px]">
              {/* Animated SVG Dotted Connection Lines */}
              <svg
                viewBox="0 0 440 390"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
                role="img"
                aria-label="Layered AWS cloud architecture network illustration"
              >
                <defs>
                  <linearGradient id="line-grad-orange" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FF9900" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.7" />
                  </linearGradient>
                  <linearGradient id="line-grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#FF9900" stopOpacity="0.7" />
                  </linearGradient>
                </defs>

                {/* Top-Left: Cloud Native (S-curve from rectangle) */}
                <path
                  d="M 140 98 C 140 155, 220 135, 220 195"
                  fill="none"
                  stroke="url(#line-grad-orange)"
                  strokeWidth="1.75"
                  strokeDasharray="5 5"
                />
                {/* Top-Right: AI & Serverless (S-curve from rectangle) */}
                <path
                  d="M 300 98 C 300 155, 220 135, 220 195"
                  fill="none"
                  stroke="url(#line-grad-blue)"
                  strokeWidth="1.75"
                  strokeDasharray="5 5"
                />
                {/* Bottom-Left: Real Projects (S-curve from rectangle) */}
                <path
                  d="M 140 292 C 140 235, 220 255, 220 195"
                  fill="none"
                  stroke="#FF9900"
                  strokeOpacity="0.65"
                  strokeWidth="1.75"
                  strokeDasharray="5 5"
                />
                {/* Bottom-Right: Student Builders (S-curve from rectangle) */}
                <path
                  d="M 300 292 C 300 235, 220 255, 220 195"
                  fill="none"
                  stroke="#38BDF8"
                  strokeOpacity="0.65"
                  strokeWidth="1.75"
                  strokeDasharray="5 5"
                />

                {/* Centered Hub Rings */}
                <circle
                  cx="220"
                  cy="195"
                  r="54"
                  fill="rgba(56,189,248,0.08)"
                  stroke="rgba(56,189,248,0.35)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="220"
                  cy="195"
                  r="76"
                  fill="none"
                  stroke="rgba(255,153,0,0.24)"
                  strokeWidth="1.2"
                  strokeDasharray="5 5"
                />
              </svg>

              {/* Floating Glass Card 1: Top Left */}
              <div className="glass-card animate-float-slow absolute top-2 left-0 z-10 p-3.5 w-[192px]">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-8 h-8 rounded-lg bg-[#FF9900]/15 border border-[#FF9900]/35 flex items-center justify-center shrink-0">
                    <Cloud className="w-4 h-4 text-[#FF9900]" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-bold text-[#F8FAFC]">Cloud Native</span>
                </div>
                <p className="text-[11.5px] text-[#A7B3C5] leading-snug">
                  Hands-on labs, architectures &amp; real deployments.
                </p>
              </div>

              {/* Center Node Badge */}
              <div className="glass-card absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 px-5 py-3.5 text-center border-[#38BDF8]/40 bg-[#0A1220]/90 shadow-[0_0_32px_-8px_rgba(56,189,248,0.45)]">
                <img
                  src="/assets/web/aws-white.png"
                  alt="AWS"
                  width={360}
                  height={215}
                  className="h-5 w-auto mx-auto mb-1.5 object-contain"
                />
                <span
                  className="block text-[10px] font-semibold tracking-[0.2em] uppercase text-[#38BDF8] whitespace-nowrap"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  RIT CHAPTER
                </span>
              </div>

              {/* Floating Glass Card 2: Top Right */}
              <div className="glass-card animate-float-delayed absolute top-2 right-0 z-10 p-3.5 w-[192px]">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-8 h-8 rounded-lg bg-[#38BDF8]/15 border border-[#38BDF8]/35 flex items-center justify-center shrink-0">
                    <Cpu className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-bold text-[#F8FAFC]">AI &amp; Serverless</span>
                </div>
                <p className="text-[11.5px] text-[#A7B3C5] leading-snug">
                  Exploring modern cloud &amp; GenAI workflows.
                </p>
              </div>

              {/* Floating Glass Card 3: Bottom Right */}
              <div className="glass-card animate-float-slow absolute bottom-2 right-0 z-10 p-3.5 w-[192px]">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-8 h-8 rounded-lg bg-[#38BDF8]/15 border border-[#38BDF8]/35 flex items-center justify-center shrink-0">
                    <Globe className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-bold text-[#F8FAFC]">Student Builders</span>
                </div>
                <p className="text-[11.5px] text-[#A7B3C5] leading-snug">
                  Peer-led workshops across RIT departments.
                </p>
              </div>

              {/* Floating Glass Card 4: Bottom Left */}
              <div className="glass-card animate-float-delayed bottom-2 left-0 absolute z-10 p-3.5 w-[192px]">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-8 h-8 rounded-lg bg-[#FF9900]/15 border border-[#FF9900]/35 flex items-center justify-center shrink-0">
                    <Terminal className="w-4 h-4 text-[#FF9900]" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-bold text-[#F8FAFC]">Real Projects</span>
                </div>
                <p className="text-[11.5px] text-[#A7B3C5] leading-snug">
                  From campus prototypes to live cloud apps.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Mobile 2x2 Glass Card Grid */}
          <div className="grid grid-cols-2 gap-3 md:hidden mt-2">
            <div className="glass-card p-3.5">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-7 h-7 rounded-lg bg-[#FF9900]/15 border border-[#FF9900]/35 flex items-center justify-center shrink-0">
                  <Cloud className="w-3.5 h-3.5 text-[#FF9900]" aria-hidden="true" />
                </div>
                <span className="text-xs font-bold text-[#F8FAFC]">Cloud Native</span>
              </div>
              <p className="text-[11px] text-[#A7B3C5] leading-snug">
                Hands-on labs, architectures &amp; real deployments.
              </p>
            </div>

            <div className="glass-card p-3.5">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-7 h-7 rounded-lg bg-[#38BDF8]/15 border border-[#38BDF8]/35 flex items-center justify-center shrink-0">
                  <Cpu className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                </div>
                <span className="text-xs font-bold text-[#F8FAFC]">AI &amp; Serverless</span>
              </div>
              <p className="text-[11px] text-[#A7B3C5] leading-snug">
                Exploring modern cloud &amp; GenAI workflows.
              </p>
            </div>

            <div className="glass-card p-3.5">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-7 h-7 rounded-lg bg-[#FF9900]/15 border border-[#FF9900]/35 flex items-center justify-center shrink-0">
                  <Terminal className="w-3.5 h-3.5 text-[#FF9900]" aria-hidden="true" />
                </div>
                <span className="text-xs font-bold text-[#F8FAFC]">Real Projects</span>
              </div>
              <p className="text-[11px] text-[#A7B3C5] leading-snug">
                From campus prototypes to live cloud apps.
              </p>
            </div>

            <div className="glass-card p-3.5">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-7 h-7 rounded-lg bg-[#38BDF8]/15 border border-[#38BDF8]/35 flex items-center justify-center shrink-0">
                  <Globe className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                </div>
                <span className="text-xs font-bold text-[#F8FAFC]">Student Builders</span>
              </div>
              <p className="text-[11px] text-[#A7B3C5] leading-snug">
                Peer-led workshops across RIT departments.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
