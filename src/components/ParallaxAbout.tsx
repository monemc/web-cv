import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import developerPortrait from "@/assets/developer-portrait.jpg";

const ParallaxAbout = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={containerRef}
      id="about"
      className="relative min-h-[150vh] py-32 overflow-hidden section-light"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />

      <div className="relative container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-screen">
          {/* Image with parallax */}
          <motion.div
            ref={imageRef}
            className="relative order-2 lg:order-1"
            style={{ y: imageY, opacity }}
          >
            <motion.div
              className="relative aspect-[3/4] max-w-md mx-auto"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              {/* Glow background */}
              <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full" />
              
              {/* Main image */}
              <div className="relative overflow-hidden rounded-2xl luma-border-glow">
                <img
                  src={developerPortrait}
                  alt="Behruz Abdurahmonov"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              </div>

              {/* Floating elements */}
              <motion.div
                className="absolute -right-8 top-1/4 glass px-4 py-2 rounded-full"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <span className="text-primary text-sm">Web3</span>
              </motion.div>
              <motion.div
                className="absolute -left-8 top-2/3 glass px-4 py-2 rounded-full"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <span className="text-primary text-sm">Solidity</span>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Text content with parallax */}
          <motion.div
            className="order-1 lg:order-2 space-y-8"
            style={{ y: textY }}
          >
            <motion.span
              className="font-body text-primary text-sm tracking-[0.3em] uppercase"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              About Me
            </motion.span>

            <motion.h2
              className="font-display italic text-5xl md:text-7xl text-foreground leading-none"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              I don't just
              <br />
              <span className="text-primary">write code</span>
            </motion.h2>

            <motion.p
              className="font-display italic text-3xl md:text-4xl text-muted-foreground"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              I craft experiences.
            </motion.p>

            <motion.div
              className="space-y-6 font-body text-lg text-foreground/80 leading-relaxed max-w-xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <p>
                As a Web3 Full Stack Developer and Smart Contract Engineer, I bridge the gap 
                between cutting-edge blockchain technology and intuitive user experiences.
              </p>
              <p>
                With expertise in Solidity, FunC, and modern web technologies, I build 
                decentralized applications that push the boundaries of what's possible.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-8 pt-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              {[
                { value: "3+", label: "Years Experience" },
                { value: "50+", label: "Projects Completed" },
                { value: "15+", label: "Certifications" },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="font-display italic text-4xl md:text-5xl text-primary">
                    {stat.value}
                  </div>
                  <div className="font-body text-sm text-muted-foreground mt-2">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ParallaxAbout;
