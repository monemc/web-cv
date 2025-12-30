import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Import assets
import heroBg1 from "@/assets/hero-bg-1.jpg";
import heroBg2 from "@/assets/hero-bg-2.jpg";
import heroBg3 from "@/assets/hero-bg-3.jpg";
import heroVideo from "@/assets/hero-video-bright.mp4";

gsap.registerPlugin(ScrollTrigger);

interface SlideContent {
  title: string;
  subtitle: string;
  description: string;
  background: string;
  isVideo?: boolean;
}

const slides: SlideContent[] = [
  {
    title: "Behruz",
    subtitle: "Web3 Developer",
    description: "Building the decentralized future",
    background: heroVideo,
    isVideo: true,
  },
  {
    title: "Smart Contracts",
    subtitle: "Solidity & FunC",
    description: "Engineering secure blockchain solutions",
    background: heroBg2,
  },
  {
    title: "Full Stack",
    subtitle: "React & Node.js",
    description: "Creating immersive web experiences",
    background: heroBg3,
  },
  {
    title: "Innovation",
    subtitle: "TON & Ethereum",
    description: "Pioneering next-gen applications",
    background: heroBg1,
  },
];

// Cinematic intro overlay component
const CinematicIntro = ({ onComplete }: { onComplete: () => void }) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 300),   // Fade in glow
      setTimeout(() => setPhase(2), 1200),  // Show text
      setTimeout(() => setPhase(3), 2500),  // Expand & fade
      setTimeout(() => onComplete(), 3500), // Complete
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-background flex items-center justify-center overflow-hidden"
      initial={{ opacity: 1 }}
      animate={{ opacity: phase >= 3 ? 0 : 1 }}
      transition={{ duration: 1, ease: "easeInOut" }}
    >
      {/* Animated glow circle */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full"
        style={{
          background: "radial-gradient(circle, hsl(var(--primary) / 0.4) 0%, transparent 70%)",
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: phase >= 1 ? (phase >= 3 ? 4 : 1) : 0, 
          opacity: phase >= 1 ? (phase >= 3 ? 0 : 0.8) : 0 
        }}
        transition={{ duration: phase >= 3 ? 1.5 : 1, ease: "easeOut" }}
      />

      {/* Particle lines */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent"
          style={{
            width: "200px",
            rotate: `${i * 45}deg`,
            transformOrigin: "center",
          }}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ 
            scaleX: phase >= 1 ? 1 : 0, 
            opacity: phase >= 2 ? 0.3 : phase >= 1 ? 0.7 : 0 
          }}
          transition={{ duration: 0.8, delay: i * 0.05 }}
        />
      ))}

      {/* Center text */}
      <motion.div
        className="relative z-10 text-center"
        initial={{ opacity: 0, scale: 0.8, filter: "blur(20px)" }}
        animate={{ 
          opacity: phase >= 2 ? 1 : 0, 
          scale: phase >= 2 ? (phase >= 3 ? 1.2 : 1) : 0.8,
          filter: phase >= 2 ? "blur(0px)" : "blur(20px)"
        }}
        transition={{ duration: 0.8 }}
      >
        <motion.p
          className="font-body text-primary text-sm tracking-[0.5em] uppercase mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: phase >= 2 ? 1 : 0, y: phase >= 2 ? 0 : 20 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Welcome to
        </motion.p>
        <motion.h1
          className="font-display italic text-foreground"
          style={{ fontSize: "clamp(4rem, 12vw, 10rem)", lineHeight: 1 }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: phase >= 2 ? 1 : 0, y: phase >= 2 ? 0 : 30 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Behruz
        </motion.h1>
        <motion.p
          className="font-body text-muted-foreground text-lg mt-4 tracking-wider"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase >= 2 ? 1 : 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          Digital Craftsman
        </motion.p>
      </motion.div>

      {/* Corner accents */}
      <motion.div
        className="absolute top-8 left-8 w-20 h-20 border-l-2 border-t-2 border-primary/50"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: phase >= 2 ? 1 : 0, scale: phase >= 2 ? 1 : 0.5 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      />
      <motion.div
        className="absolute bottom-8 right-8 w-20 h-20 border-r-2 border-b-2 border-primary/50"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: phase >= 2 ? 1 : 0, scale: phase >= 2 ? 1 : 0.5 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      />
    </motion.div>
  );
};

const ImmersiveHero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [introComplete, setIntroComplete] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Lighter spring for better performance
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 20,
    restDelta: 0.01,
  });

  // Transform values for parallax effects
  const backgroundY = useTransform(smoothProgress, [0, 1], ["0%", "20%"]);
  const titleScale = useTransform(smoothProgress, [0, 0.2], [1, 0.85]);
  const titleOpacity = useTransform(smoothProgress, [0, 0.15], [1, 0]);

  useEffect(() => {
    if (!introComplete) return;
    setIsLoaded(true);

    const unsubscribe = scrollYProgress.on("change", (value) => {
      const slideIndex = Math.min(Math.floor(value * slides.length), slides.length - 1);
      setCurrentSlide(slideIndex);
    });

    return () => unsubscribe();
  }, [scrollYProgress, introComplete]);

  useEffect(() => {
    if (!containerRef.current || !introComplete) return;

    // Simplified GSAP - just using for slide detection, not heavy pinning
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [introComplete]);

  const handleIntroComplete = () => {
    setShowIntro(false);
    setIntroComplete(true);
  };

  return (
    <>
      {/* Cinematic Intro */}
      <AnimatePresence>
        {showIntro && <CinematicIntro onComplete={handleIntroComplete} />}
      </AnimatePresence>

      <div ref={containerRef} className="relative" style={{ height: `${slides.length * 100}vh` }}>
        {/* Fixed background container */}
        <div className="fixed inset-0 z-0">
          <AnimatePresence mode="sync">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute inset-0"
            >
              {slides[currentSlide].isVideo ? (
                <video
                  src={slides[currentSlide].background}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                  style={{ filter: "brightness(0.9)" }}
                />
              ) : (
                <motion.img
                  src={slides[currentSlide].background}
                  alt=""
                  className="w-full h-full object-cover"
                  style={{ y: backgroundY }}
                />
              )}
              {/* Gradient overlays */}
              <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background/80" />
              <div className="absolute inset-0 bg-gradient-to-r from-background/30 via-transparent to-background/30" />
            </motion.div>
          </AnimatePresence>

          {/* Blue glow border */}
          <div className="absolute inset-6 md:inset-12 rounded-3xl luma-border-glow pointer-events-none opacity-40" />
          
          {/* Subtle noise */}
          <div className="absolute inset-0 noise-overlay opacity-20" />
        </div>

        {/* Scrollable content sections */}
        {slides.map((slide, index) => (
          <section
            key={index}
            className="relative h-screen flex items-center justify-center z-10"
          >
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: false, amount: 0.6 }}
              className="text-center px-4"
            >
              {/* Slide number indicator */}
              <motion.div
                className="mb-8 flex items-center justify-center gap-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <span className="text-primary font-body text-sm tracking-[0.3em]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="w-16 h-[1px] bg-gradient-to-r from-primary/80 to-primary/20" />
                <span className="text-muted-foreground font-body text-sm tracking-[0.3em]">
                  {String(slides.length).padStart(2, "0")}
                </span>
              </motion.div>

              {/* Subtitle */}
              <motion.p
                className="font-body text-primary text-sm md:text-base tracking-[0.3em] uppercase mb-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                {slide.subtitle}
              </motion.p>

              {/* Main title */}
              <motion.h1
                className="font-display italic text-foreground"
                style={{
                  fontSize: index === 0 ? "clamp(4rem, 14vw, 11rem)" : "clamp(3rem, 10vw, 8rem)",
                  lineHeight: 0.95,
                  scale: index === 0 ? titleScale : 1,
                  opacity: index === 0 ? titleOpacity : 1,
                }}
                initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.25, duration: 0.6 }}
              >
                {slide.title}
              </motion.h1>

              {/* Description */}
              <motion.p
                className="font-body text-muted-foreground text-lg md:text-xl mt-6 max-w-lg mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                {slide.description}
              </motion.p>

              {/* Scroll indicator (only on first slide) */}
              {index === 0 && (
                <motion.div
                  className="mt-16"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                >
                  <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                    className="flex flex-col items-center gap-3"
                  >
                    <span className="text-muted-foreground font-body text-xs tracking-wider uppercase">
                      Scroll to explore
                    </span>
                    <div className="w-[1px] h-10 bg-gradient-to-b from-primary via-primary/50 to-transparent" />
                  </motion.div>
                </motion.div>
              )}
            </motion.div>
          </section>
        ))}

        {/* Progress indicator */}
        <motion.div
          className="fixed right-6 md:right-10 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: introComplete ? 1 : 0, x: introComplete ? 0 : 30 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          {slides.map((_, index) => (
            <motion.button
              key={index}
              className="relative w-3 h-3 group"
              onClick={() => {
                const targetScroll = (index / slides.length) * (containerRef.current?.scrollHeight || 0);
                window.scrollTo({ top: targetScroll, behavior: "smooth" });
              }}
              whileHover={{ scale: 1.3 }}
            >
              <div
                className={`w-full h-full rounded-full transition-all duration-300 ${
                  currentSlide === index
                    ? "bg-primary shadow-[0_0_12px_hsl(var(--primary)/0.6)]"
                    : "bg-muted-foreground/30 group-hover:bg-muted-foreground/60"
                }`}
              />
              {currentSlide === index && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute -inset-1 rounded-full border border-primary/50"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Bottom gradient transition */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background via-background/50 to-transparent z-20 pointer-events-none" />
      </div>
    </>
  );
};

export default ImmersiveHero;
