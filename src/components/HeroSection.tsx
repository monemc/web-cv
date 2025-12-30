import { motion } from "framer-motion";

const FloatingCard = ({ 
  delay = 0, 
  className = "",
  rotate = 0 
}: { 
  delay?: number; 
  className?: string;
  rotate?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: delay + 0.5, duration: 0.8 }}
    className={`absolute glass-dark luma-border-glow rounded-2xl overflow-hidden ${className}`}
    style={{ transform: `rotate(${rotate}deg)` }}
  >
    <motion.div
      animate={{ 
        y: [0, -15, 0],
        rotate: [rotate, rotate + 2, rotate]
      }}
      transition={{ 
        duration: 6, 
        repeat: Infinity, 
        ease: "easeInOut",
        delay: delay 
      }}
      className="w-full h-full"
    >
      <div className="w-full h-full bg-gradient-to-br from-luma-blue/20 via-transparent to-primary/10 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full bg-primary/30 animate-glow-pulse" />
      </div>
    </motion.div>
  </motion.div>
);

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden section-dark">
      {/* Background gradient */}
      <div 
        className="absolute inset-0 opacity-40"
        style={{ background: "var(--gradient-hero)" }}
      />
      
      {/* Blue glow border effect */}
      <div className="absolute inset-4 md:inset-8 rounded-3xl luma-border-glow pointer-events-none" />
      
      {/* Floating cards */}
      <FloatingCard 
        delay={0} 
        rotate={-12}
        className="w-32 h-44 md:w-48 md:h-64 top-[15%] left-[5%] md:left-[10%]" 
      />
      <FloatingCard 
        delay={0.3} 
        rotate={8}
        className="w-28 h-40 md:w-44 md:h-56 top-[20%] right-[5%] md:right-[12%]" 
      />
      <FloatingCard 
        delay={0.6} 
        rotate={-6}
        className="w-24 h-36 md:w-40 md:h-52 bottom-[20%] left-[8%] md:left-[15%]" 
      />
      <FloatingCard 
        delay={0.9} 
        rotate={15}
        className="w-28 h-40 md:w-44 md:h-56 bottom-[15%] right-[8%] md:right-[10%]" 
      />

      {/* Main content */}
      <div className="relative z-10 text-center px-4">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-body text-muted-foreground text-sm md:text-base tracking-[0.3em] uppercase mb-6"
        >
          Web3 Full Stack Developer
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-display italic hero-text text-foreground"
        >
          Behruz
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-body text-muted-foreground text-lg md:text-xl mt-8 max-w-md mx-auto"
        >
          Smart Contract Engineer
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12"
        >
          <a 
            href="#about"
            className="inline-flex items-center gap-2 text-primary hover:text-foreground transition-colors font-body text-sm tracking-wider"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              ↓
            </motion.span>
          </a>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
