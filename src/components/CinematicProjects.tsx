import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

// Import project images
import projectDashboard from "@/assets/project-dashboard.jpg";
import projectAiFraud from "@/assets/project-ai-fraud.jpg";
import projectSupply from "@/assets/project-supply.jpg";
import projectQr from "@/assets/project-qr.jpg";

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  tech: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: "Business Dashboard",
    category: "Enterprise Analytics",
    description: "Real-time data visualization platform with AI-powered insights for enterprise decision making.",
    image: projectDashboard,
    tech: ["React", "TypeScript", "D3.js", "Node.js"],
  },
  {
    id: 2,
    title: "AI Fraud Detection",
    category: "Machine Learning",
    description: "Neural network-based fraud detection system processing millions of transactions in real-time.",
    image: projectAiFraud,
    tech: ["Python", "TensorFlow", "React", "PostgreSQL"],
  },
  {
    id: 3,
    title: "Supply Chain Tracking",
    category: "Blockchain",
    description: "Decentralized supply chain management with real-time tracking and smart contract automation.",
    image: projectSupply,
    tech: ["Solidity", "React", "Node.js", "Web3.js"],
  },
  {
    id: 4,
    title: "QR Payment System",
    category: "FinTech",
    description: "Instant QR-based payment processing with multi-currency support and crypto integration.",
    image: projectQr,
    tech: ["TON", "FunC", "React Native", "Node.js"],
  },
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  // Different transitions for first half vs second half
  const isSecondHalf = index >= 2;
  
  const y = useTransform(
    scrollYProgress, 
    [0, 0.5, 1], 
    isSecondHalf ? [50, 0, -50] : [80, 0, -80]
  );
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.95]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.3]);
  
  // Morph effect for second half
  const rotateX = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    isSecondHalf ? [5, 0, -5] : [0, 0, 0]
  );

  return (
    <motion.div
      ref={cardRef}
      className="min-h-screen flex items-center justify-center py-16 md:py-20 px-4"
      style={{ opacity }}
    >
      <motion.div
        className="relative w-full max-w-6xl mx-auto perspective-1000"
        style={{ scale, y, rotateX }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center ${
          index % 2 === 0 ? "" : "md:flex-row-reverse"
        }`}>
          {/* Project Image */}
          <motion.div
            className={`relative overflow-hidden rounded-2xl ${
              index % 2 === 0 ? "md:order-1" : "md:order-2"
            }`}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="aspect-video relative group cursor-pointer">
              <motion.img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover rounded-2xl"
                animate={{ scale: isHovered ? 1.05 : 1 }}
                transition={{ duration: 0.6 }}
              />
              {/* Reduced overlay - less transparent */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-background/10 to-transparent rounded-2xl" />
              
              {/* Glow effect on hover */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 rounded-2xl"
                    style={{
                      boxShadow: "inset 0 0 0 2px hsl(var(--primary) / 0.5), 0 0 40px hsl(var(--primary) / 0.3)",
                    }}
                  />
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Project Info */}
          <motion.div
            className={`space-y-4 md:space-y-6 ${index % 2 === 0 ? "md:order-2" : "md:order-1"}`}
            initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            {/* Project number */}
            <div className="flex items-center gap-4">
              <span className="font-display italic text-4xl md:text-6xl text-primary/40">
                {String(project.id).padStart(2, "0")}
              </span>
              <div className="h-[1px] flex-1 bg-gradient-to-r from-primary/50 to-transparent" />
            </div>

            {/* Category */}
            <span className="inline-block font-body text-primary text-xs md:text-sm tracking-[0.2em] uppercase">
              {project.category}
            </span>

            {/* Title */}
            <h3 className="font-display italic text-3xl md:text-5xl text-foreground">
              {project.title}
            </h3>

            {/* Description */}
            <p className="font-body text-muted-foreground text-base md:text-lg leading-relaxed">
              {project.description}
            </p>

            {/* Tech stack */}
            <div className="flex flex-wrap gap-2 md:gap-3">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="glass px-3 md:px-4 py-1.5 md:py-2 rounded-full font-body text-xs md:text-sm text-foreground/80 border border-primary/20"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* View Project button */}
            <motion.button
              className="group flex items-center gap-3 font-body text-primary hover:text-foreground transition-colors mt-4"
              whileHover={{ x: 10 }}
            >
              <span className="tracking-wider text-sm md:text-base">View Project</span>
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const CinematicProjects = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={containerRef}
      id="projects"
      className="relative bg-background"
    >
      {/* Section header */}
      <div className="pt-24 md:pt-32 pb-12 md:pb-20 text-center px-4">
        <motion.span
          className="font-body text-primary text-xs md:text-sm tracking-[0.3em] uppercase"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Featured Work
        </motion.span>
        <motion.h2
          className="font-display italic text-5xl md:text-8xl text-foreground mt-4"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
        >
          Projects
        </motion.h2>
      </div>

      {/* Projects - no longer sticky, each has its own scroll behavior */}
      <div className="relative">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};

export default CinematicProjects;
