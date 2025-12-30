import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-light py-32 md:py-48 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text content */}
          <div ref={ref}>
            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="font-display italic section-title text-secondary-foreground mb-8"
            >
              About
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-display italic text-2xl md:text-4xl text-secondary-foreground/90 leading-relaxed mb-8"
            >
              I don't just write code.
              <br />
              <span className="text-primary">I craft experiences.</span>
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="font-body text-secondary-foreground/70 text-lg leading-relaxed"
            >
              Web3 enthusiast with a passion for building decentralized solutions. 
              Specializing in smart contract development on TON and Ethereum, 
              crafting seamless Telegram Mini Apps, and creating full-stack 
              applications that push the boundaries of what's possible.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <div className="px-4 py-2 bg-secondary-foreground/5 rounded-full">
                <span className="font-body text-sm text-secondary-foreground/80">Tashkent, Uzbekistan</span>
              </div>
              <div className="px-4 py-2 bg-secondary-foreground/5 rounded-full">
                <span className="font-body text-sm text-secondary-foreground/80">TSUE Student</span>
              </div>
            </motion.div>
          </div>

          {/* Image/Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Glow effect behind */}
              <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-3xl" />
              
              {/* Main container */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden border border-secondary-foreground/10 bg-gradient-to-br from-secondary-foreground/5 to-secondary-foreground/10">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <span className="font-display italic text-8xl text-secondary-foreground/10">B</span>
                  </div>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-primary animate-glow-pulse" />
                <div className="absolute bottom-4 left-4 w-2 h-2 rounded-full bg-primary/50" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
