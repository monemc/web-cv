import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skills = [
  { name: "Solidity", category: "Blockchain" },
  { name: "FunC/TON", category: "Blockchain" },
  { name: "React", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "TypeScript", category: "Language" },
  { name: "Three.js", category: "3D" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Docker", category: "DevOps" },
];

const SkillCard = ({ skill, index }: { skill: { name: string; category: string }; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="group relative"
    >
      <div className="glass luma-border-glow rounded-2xl p-6 md:p-8 h-full transition-all duration-300 group-hover:luma-glow-strong">
        <p className="font-body text-xs text-primary uppercase tracking-wider mb-2">
          {skill.category}
        </p>
        <h3 className="font-display text-2xl md:text-3xl text-foreground">
          {skill.name}
        </h3>
        
        {/* Decorative corner */}
        <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-primary/50 group-hover:bg-primary transition-colors" />
      </div>
    </motion.div>
  );
};

const SkillsSection = () => {
  const titleRef = useRef(null);
  const isInView = useInView(titleRef, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-dark py-32 md:py-48 relative overflow-hidden">
      {/* Background gradient */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{ background: "radial-gradient(ellipse 60% 40% at 50% 100%, hsl(212 100% 65% / 0.1), transparent)" }}
      />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.h2
          ref={titleRef}
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="font-display italic section-title text-foreground mb-16 md:mb-24"
        >
          Expertise
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {skills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>

        {/* Additional tools */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 flex flex-wrap justify-center gap-4"
        >
          {["GSAP", "Tailwind", "Git", "AWS", "Figma", "Web3.js"].map((tool) => (
            <span 
              key={tool}
              className="px-4 py-2 text-sm font-body text-muted-foreground border border-border rounded-full hover:border-primary hover:text-primary transition-colors"
            >
              {tool}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
