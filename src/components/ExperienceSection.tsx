import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    title: "Web3 Developer & Smart Contract Engineer",
    company: "Freelance",
    period: "2023 - Present",
    description: "Solidity va FunC orqali TON & Ethereum smart contractlar. Web3 Telegram Mini Apps.",
    highlights: ["Smart Contracts", "TON Blockchain", "Telegram Mini Apps"],
  },
  {
    title: "Full Stack Developer",
    company: "Freelance",
    period: "2021 - Present",
    description: "React, Node.js web ilovalar va Telegram botlar yaratish.",
    highlights: ["React", "Node.js", "Telegram Bots"],
  },
  {
    title: "Bachelor's in Business Management",
    company: "TSUE",
    period: "2024 - 2028",
    description: "Tashkent State University of Economics",
    highlights: ["Business", "Management", "Economics"],
  },
];

const ExperienceCard = ({ 
  experience, 
  index 
}: { 
  experience: typeof experiences[0]; 
  index: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className="relative"
    >
      {/* Timeline connector */}
      {index !== experiences.length - 1 && (
        <div className="absolute left-6 top-16 w-px h-full bg-gradient-to-b from-primary/50 to-transparent hidden md:block" />
      )}

      <div className="glass luma-border-glow rounded-2xl p-6 md:p-8 group hover:luma-glow transition-all duration-500">
        <div className="flex items-start gap-4">
          {/* Timeline dot */}
          <div className="hidden md:flex w-12 h-12 rounded-full bg-primary/10 luma-border items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
            <div className="w-3 h-3 rounded-full bg-primary animate-glow-pulse" />
          </div>

          <div className="flex-1">
            <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
              <div>
                <h3 className="font-display text-xl md:text-2xl text-foreground group-hover:text-primary transition-colors">
                  {experience.title}
                </h3>
                <p className="font-body text-primary text-sm mt-1">
                  {experience.company}
                </p>
              </div>
              <span className="font-body text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full">
                {experience.period}
              </span>
            </div>

            <p className="font-body text-muted-foreground mb-4">
              {experience.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {experience.highlights.map((highlight) => (
                <span 
                  key={highlight}
                  className="px-3 py-1 text-xs font-body text-primary border border-primary/30 rounded-full"
                >
                  {highlight}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const ExperienceSection = () => {
  const titleRef = useRef(null);
  const isInView = useInView(titleRef, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-dark py-32 md:py-48 relative overflow-hidden">
      {/* Background accent */}
      <div 
        className="absolute top-0 right-0 w-1/2 h-full opacity-20"
        style={{ background: "radial-gradient(ellipse 80% 50% at 100% 0%, hsl(212 100% 65% / 0.15), transparent)" }}
      />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.h2
          ref={titleRef}
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="font-display italic section-title text-foreground mb-16 md:mb-24"
        >
          Journey
        </motion.h2>

        <div className="space-y-6 md:space-y-8 max-w-4xl">
          {experiences.map((experience, index) => (
            <ExperienceCard key={experience.title} experience={experience} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
