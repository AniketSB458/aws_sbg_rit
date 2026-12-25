import {
  type KeyboardEvent as ReactKeyboardEvent,
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Pause,
  Play,
  RotateCcw,
  Video,
} from 'lucide-react';
import {
  DEMO_CHAPTERS,
  DEMO_DURATION_SEC,
  getChapterIndexForTime,
} from '../lib/posterQr';
import { useRevealOnScroll } from '../lib/useRevealOnScroll';
import { StaticQrStory } from './StaticQrStory';

const LazyQrWalkthroughScene = lazy(() => import('./QrWalkthroughScene'));

const SECOND_DEMO_VIDEO = {
  youtubeId: 'emP0-49fCCI',
  shareUrl: 'https://youtube.com/shorts/emP0-49fCCI?si=xv60twgWn2rb0SDB',
  embedUrl: 'https://www.youtube.com/embed/emP0-49fCCI?rel=0&modestbranding=1',
  title: 'Cloud & Builder Demo Video',
  caption: 'Watch the showcase directly in the demo player.',
};

const DEMOS = [
  {
    id: 'qr-walkthrough',
    label: '01 · From QR code to web page',
    title: 'From QR code to web page',
    description:
      'Follow how a campus poster QR scan turns into an HTTPS request and renders this site on your phone.',
  },
  {
    id: 'video-demo',
    label: '02 · Video Showcase',
    title: 'Cloud & Builder Video Showcase',
    description:
      'Video walkthrough highlighting the AWS Student Builder Group experience.',
  },
] as const;

function probeWebglSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function DemoSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { ref: revealRef, revealClass } = useRevealOnScroll<HTMLDivElement>();
  const motionReduced = useReducedMotion();
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [activeSlide, setActiveSlide] = useState<0 | 1>(0);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [shouldLoad3d, setShouldLoad3d] = useState(false);
  const [is3dReady, setIs3dReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [seekVersion, setSeekVersion] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Pause fallback SVG animation when section scrolls off-screen
  const [isSectionVisible, setIsSectionVisible] = useState(true);
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsSectionVisible(entry ? entry.isIntersecting : true);
      },
      { threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Fallback animation loop for the lightweight SVG scene when WebGL is unavailable (and motion allowed)
  useEffect(() => {
    if (
      activeSlide !== 0 ||
      !webglUnavailable ||
      prefersReducedMotion ||
      !isPlaying ||
      !isSectionVisible
    ) {
      return;
    }

    let rafId = 0;
    let last = performance.now();

    const step = (now: number) => {
      if (document.hidden) {
        last = now;
        rafId = requestAnimationFrame(step);
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;

      setCurrentTime((prev) => {
        const next = prev + dt;
        if (next >= DEMO_DURATION_SEC) {
          setIsPlaying(false);
          return DEMO_DURATION_SEC;
        }
        return next;
      });
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [activeSlide, webglUnavailable, prefersReducedMotion, isPlaying, isSectionVisible]);

  // Activate 3D engine only on explicit user interaction (Play, Replay, Seek, Chapter)
  const activateSceneEngine = useCallback(() => {
    if (shouldLoad3d || webglUnavailable || prefersReducedMotion) return;
    if (!probeWebglSupport()) {
      setWebglUnavailable(true);
      return;
    }
    setShouldLoad3d(true);
  }, [shouldLoad3d, webglUnavailable, prefersReducedMotion]);

  const activeChapterIndex = getChapterIndexForTime(currentTime);
  const activeChapter = DEMO_CHAPTERS[activeChapterIndex];

  const handleGoToSlide = useCallback(
    (nextSlide: 0 | 1) => {
      if (nextSlide === activeSlide) return;
      if (nextSlide !== 0) {
        setIsPlaying(false);
      }
      setSlideDirection(nextSlide > activeSlide ? 1 : -1);
      setActiveSlide(nextSlide);
    },
    [activeSlide],
  );

  const handlePrevSlide = useCallback(() => {
    handleGoToSlide(activeSlide === 0 ? 1 : 0);
  }, [activeSlide, handleGoToSlide]);

  const handleNextSlide = useCallback(() => {
    handleGoToSlide(activeSlide === 1 ? 0 : 1);
  }, [activeSlide, handleGoToSlide]);

  const handlePlay = useCallback(() => {
    activateSceneEngine();
    if (currentTime >= DEMO_DURATION_SEC - 0.1) {
      setCurrentTime(0);
      setSeekVersion((v) => v + 1);
    }
    setIsPlaying(true);
  }, [activateSceneEngine, currentTime]);

  const handlePause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const handleTogglePlay = useCallback(() => {
    if (isPlaying) {
      handlePause();
    } else {
      handlePlay();
    }
  }, [isPlaying, handlePause, handlePlay]);

  const handleReplay = useCallback(() => {
    activateSceneEngine();
    setCurrentTime(0);
    setSeekVersion((v) => v + 1);
    setIsPlaying(true);
  }, [activateSceneEngine]);

  const handleSeek = useCallback(
    (nextTime: number) => {
      const clamped = Math.max(0, Math.min(DEMO_DURATION_SEC, nextTime));
      activateSceneEngine();
      setIsPlaying(false);
      setCurrentTime(clamped);
      setSeekVersion((v) => v + 1);
    },
    [activateSceneEngine],
  );

  const handleSelectChapter = useCallback(
    (chapterIndex: number) => {
      const target = DEMO_CHAPTERS[chapterIndex];
      if (!target) return;
      handleSeek(target.jumpTime);
    },
    [handleSeek],
  );

  const handleFirstFrameReady = useCallback(() => {
    setIs3dReady(true);
  }, []);

  const handleWebglUnavailable = useCallback(() => {
    setWebglUnavailable(true);
    setIs3dReady(false);
  }, []);

  const handlePlayerKeyDown = useCallback(
    (e: ReactKeyboardEvent<HTMLDivElement>) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName ?? '';
      const isInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      const isInteractiveButton = tag === 'BUTTON' || tag === 'A';

      if (e.key === 'k' || e.key === 'K') {
        if (!isInput) {
          e.preventDefault();
          handleTogglePlay();
        }
        return;
      }

      if (e.key === ' ' && !isInput && !isInteractiveButton) {
        e.preventDefault();
        handleTogglePlay();
        return;
      }

      if (isInput) return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const step = e.shiftKey ? 0.25 : 1.0;
        handleSeek(currentTime - step);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const step = e.shiftKey ? 0.25 : 1.0;
        handleSeek(currentTime + step);
      } else if (e.key === 'Home') {
        e.preventDefault();
        handleSeek(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        handleSeek(DEMO_DURATION_SEC);
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        handleReplay();
      } else if (e.key === '1') {
        e.preventDefault();
        handleSelectChapter(0);
      } else if (e.key === '2') {
        e.preventDefault();
        handleSelectChapter(1);
      } else if (e.key === '3') {
        e.preventDefault();
        handleSelectChapter(2);
      }
    },
    [currentTime, handleReplay, handleSeek, handleSelectChapter, handleTogglePlay],
  );

  const showOpeningStillOverlay = !webglUnavailable && (!shouldLoad3d || !is3dReady);
  const currentDemoMeta = DEMOS[activeSlide];

  return (
    <section
      id="demo"
      ref={sectionRef}
      className="scroll-mt-24 w-full section-dark-backdrop py-20 sm:py-24 border-t border-white/8"
    >
      <div ref={revealRef} className={`mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 ${revealClass}`}>
        {/* Section Header + Slide Arrow Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-2">
              <p
                className="text-xs font-semibold uppercase tracking-[0.2em] text-[#38BDF8]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                CLOUD CONCEPT DEMO
              </p>
              <span aria-hidden="true" className="text-[#A7B3C5]/50 text-xs">
                ·
              </span>
              <span
                className="text-xs font-medium text-[#FF9900]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                Demo {activeSlide + 1} of {DEMOS.length}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] mb-2.5">
              {currentDemoMeta.title}
            </h2>
            <p className="text-sm sm:text-base text-[#A7B3C5] leading-relaxed">
              {currentDemoMeta.description}
            </p>
          </div>

          {/* Slide Switcher + Arrow Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="glass-pill p-1 rounded-xl flex items-center gap-1">
              <button
                type="button"
                onClick={() => handleGoToSlide(0)}
                aria-pressed={activeSlide === 0}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeSlide === 0
                    ? 'bg-[#FF9900] text-[#050914] font-bold'
                    : 'text-[#A7B3C5] hover:text-white'
                }`}
              >
                01 · QR to Web
              </button>
              <button
                type="button"
                onClick={() => handleGoToSlide(1)}
                aria-pressed={activeSlide === 1}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeSlide === 1
                    ? 'bg-[#FF9900] text-[#050914] font-bold'
                    : 'text-[#A7B3C5] hover:text-white'
                }`}
              >
                <Video className="w-3.5 h-3.5" aria-hidden="true" />
                <span>02 · Video</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Previous demo"
                className="w-10 h-10 rounded-xl glass-pill flex items-center justify-center text-[#F8FAFC] hover:border-[#FF9900]/50 hover:text-[#FF9900] btn-interactive"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Next demo"
                className="w-10 h-10 rounded-xl glass-pill flex items-center justify-center text-[#F8FAFC] hover:border-[#FF9900]/50 hover:text-[#FF9900] btn-interactive"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Slide Container */}
        <div className="relative">
          {/* Floating Side Arrow Controls on Desktop */}
          <button
            type="button"
            onClick={handlePrevSlide}
            aria-label="Slide to previous demo"
            className="hidden xl:flex absolute -left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#0A1220]/95 border border-white/15 shadow-lg items-center justify-center text-[#F8FAFC] hover:border-[#FF9900] hover:text-[#FF9900] btn-interactive"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNextSlide}
            aria-label="Slide to next demo"
            className="hidden xl:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#0A1220]/95 border border-white/15 shadow-lg items-center justify-center text-[#F8FAFC] hover:border-[#FF9900] hover:text-[#FF9900] btn-interactive"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>

          <AnimatePresence mode="wait" initial={false}>
            {activeSlide === 0 ? (
              <motion.div
                key="slide-qr"
                initial={
                  motionReduced
                    ? false
                    : { opacity: 0, x: slideDirection * 32 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  motionReduced
                    ? undefined
                    : { opacity: 0, x: slideDirection * -32 }
                }
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                {prefersReducedMotion ? (
                  <div>
                    <p
                      className="text-xs text-[#A7B3C5] mb-4"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      Reduced motion enabled — showing three selected stills.
                    </p>
                    <StaticQrStory mode="reduced-motion" currentTime={currentTime} />
                  </div>
                ) : (
                  <div
                    role="region"
                    aria-label="From QR code to web page interactive demo"
                    onKeyDown={handlePlayerKeyDown}
                    className="glass-card overflow-hidden"
                  >
                    {/* Steady matte navy stage (#161D26) matching the 3D/SVG scene */}
                    <div
                      tabIndex={0}
                      aria-label="Interactive walkthrough stage. Press Space or K to play or pause, Left or Right arrow to seek, 1 to 3 for chapters, and R to replay."
                      className="w-full h-[430px] sm:h-[440px] md:h-[480px] lg:h-[520px] bg-[#161D26] relative overflow-hidden"
                    >
                      {webglUnavailable ? (
                        <StaticQrStory mode="animated" currentTime={currentTime} />
                      ) : (
                        <>
                          {shouldLoad3d ? (
                            <Suspense fallback={null}>
                              <LazyQrWalkthroughScene
                                currentTime={currentTime}
                                isPlaying={isPlaying}
                                seekVersion={seekVersion}
                                onTimeChange={setCurrentTime}
                                onPlaybackComplete={handlePause}
                                onWebglUnavailable={handleWebglUnavailable}
                                onFirstFrameReady={handleFirstFrameReady}
                              />
                            </Suspense>
                          ) : null}

                          {showOpeningStillOverlay ? (
                            <div className="absolute inset-0 z-10 bg-[#161D26]">
                              <StaticQrStory mode="opening-still" currentTime={0} />
                            </div>
                          ) : null}
                        </>
                      )}
                    </div>

                    {/* Captions, playback controls, seek slider & chapters strictly outside the canvas */}
                    <div className="border-t border-white/10 bg-[#0A1220]/90 p-4 sm:p-5 space-y-4">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="min-w-0">
                          <div
                            className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#A7B3C5] mb-1"
                            style={{ fontFamily: 'var(--font-mono)' }}
                          >
                            <span className="font-semibold text-[#FF9900] whitespace-nowrap">
                              {activeChapter.label} ({activeChapter.timeRange})
                            </span>
                            <span aria-hidden="true" className="text-white/30">
                              ·
                            </span>
                            <span className="text-[#A7B3C5] tabular-nums whitespace-nowrap">
                              {currentTime.toFixed(1)}s / {DEMO_DURATION_SEC.toFixed(0)}s
                            </span>
                          </div>
                          <p
                            className="text-base sm:text-lg font-bold text-[#F8FAFC]"
                            aria-live="polite"
                          >
                            {activeChapter.caption}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {!isPlaying ? (
                            <button
                              type="button"
                              onClick={handlePlay}
                              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-[#FF9900] hover:bg-[#E68A00] text-[#050914] text-sm font-bold whitespace-nowrap btn-interactive"
                            >
                              <Play className="w-4 h-4" aria-hidden="true" />
                              <span>Play demo</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={handlePause}
                              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-white/15 hover:bg-white/20 text-white text-sm font-semibold whitespace-nowrap btn-interactive border border-white/15"
                            >
                              <Pause className="w-4 h-4" aria-hidden="true" />
                              <span>Pause</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={handleReplay}
                            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-[#F8FAFC] text-sm font-semibold whitespace-nowrap btn-interactive"
                          >
                            <RotateCcw className="w-4 h-4" aria-hidden="true" />
                            <span>Replay</span>
                          </button>

                          <button
                            type="button"
                            onClick={handleNextSlide}
                            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 hover:bg-[#38BDF8]/20 text-[#38BDF8] text-sm font-semibold whitespace-nowrap btn-interactive"
                          >
                            <span>Next demo</span>
                            <ChevronRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2 border-t border-white/10">
                        <div className="flex-1 flex items-center gap-3 min-w-0">
                          <label htmlFor="walkthrough-seek" className="sr-only">
                            Seek demo timeline
                          </label>
                          <input
                            id="walkthrough-seek"
                            type="range"
                            min={0}
                            max={DEMO_DURATION_SEC}
                            step={0.05}
                            value={currentTime}
                            aria-valuetext={`${activeChapter.label}: ${activeChapter.caption}`}
                            onChange={(e) => handleSeek(parseFloat(e.target.value))}
                            className="w-full h-2 accent-[#FF9900] bg-white/15 rounded-md cursor-pointer"
                          />
                        </div>

                        <div
                          className="flex flex-wrap items-center gap-1.5 shrink-0"
                          role="group"
                          aria-label="Demo chapters"
                        >
                          {DEMO_CHAPTERS.map((chapter) => {
                            const active = activeChapterIndex === chapter.index;
                            return (
                              <button
                                key={chapter.id}
                                type="button"
                                onClick={() => handleSelectChapter(chapter.index)}
                                aria-pressed={active}
                                className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold border whitespace-nowrap btn-interactive ${
                                  active
                                    ? 'bg-[#FF9900] text-[#050914] border-[#FF9900]'
                                    : 'bg-white/5 text-[#A7B3C5] border-white/10 hover:bg-white/10 hover:text-white'
                                }`}
                              >
                                {chapter.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="slide-video"
                initial={
                  motionReduced
                    ? false
                    : { opacity: 0, x: slideDirection * 32 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  motionReduced
                    ? undefined
                    : { opacity: 0, x: slideDirection * -32 }
                }
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                role="region"
                aria-label="Video showcase demo"
                className="glass-card overflow-hidden"
              >
                {/* Video Stage */}
                <div className="w-full h-[430px] sm:h-[440px] md:h-[480px] lg:h-[520px] bg-[#050914] relative flex items-center justify-center p-4 sm:p-6 overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(50%_55%_at_50%_50%,rgba(56,189,248,0.14)_0%,rgba(5,9,20,0)_75%)] pointer-events-none"
                  />

                  {/* Vertical 9:16 Shorts frame */}
                  <div className="relative z-10 h-full aspect-[9/16] max-h-full rounded-2xl overflow-hidden border border-white/20 bg-black shadow-[0_24px_60px_-15px_rgba(0,0,0,0.9)]">
                    <iframe
                      src={SECOND_DEMO_VIDEO.embedUrl}
                      title={SECOND_DEMO_VIDEO.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      loading="lazy"
                      className="w-full h-full border-0"
                    />
                  </div>
                </div>

                {/* Video Footer Bar */}
                <div className="border-t border-white/10 bg-[#0A1220]/90 p-4 sm:p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div
                        className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#A7B3C5] mb-1"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        <span className="font-semibold text-[#FF9900]">
                          Video Showcase
                        </span>
                      </div>
                      <p className="text-base sm:text-lg font-bold text-[#F8FAFC]">
                        {SECOND_DEMO_VIDEO.caption}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={handlePrevSlide}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-[#F8FAFC] text-sm font-semibold whitespace-nowrap btn-interactive"
                      >
                        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                        <span>QR Demo</span>
                      </button>

                      <a
                        href={SECOND_DEMO_VIDEO.shareUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-[#FF9900] hover:bg-[#E68A00] text-[#050914] text-sm font-bold whitespace-nowrap btn-interactive"
                      >
                        <span>Watch on YouTube</span>
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="glass-card mt-5 px-4 py-3.5 sm:px-5 sm:py-4 flex items-center gap-3">
          <span
            aria-hidden="true"
            className="w-1.5 h-5 rounded-full bg-[#FF9900] shrink-0"
          />
          <p className="text-sm sm:text-[15px] font-medium text-[#F8FAFC] leading-snug">
            Explore cloud concepts like this through hands-on projects and workshops at AWS Student Builder Group at RIT.
          </p>
        </div>
      </div>
    </section>
  );
}
