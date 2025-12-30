import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Business Dashboard",
    description: "Enterprise Analytics Platform",
    category: "Full Stack",
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    title: "AI Fraud Detection",
    description: "Machine Learning Security System",
    category: "AI/ML",
    color: "from-purple-500/20 to-pink-500/20",
  },
  {
    title: "Supply Chain Tracking",
    description: "Blockchain-based Logistics",
    category: "Web3",
    color: "from-green-500/20 to-emerald-500/20",
  },
  {
    title: "QR Code Systems",
    description: "Dynamic Code Generation",
    category: "Full Stack",
    color: "from-orange-500/20 to-red-500/20",
  },
];

const ProjectCard = ({ 
  project, 
  index 
}: { 
  project: typeof projects[0]; 
  index: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      className="group relative"
    >
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-secondary-foreground/5 border border-secondary-foreground/10">
        {/* Gradient background */}
        <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-50 group-hover:opacity-100 transition-opacity duration-500`} />
        
        {/* Content overlay */}
        <div className="absolute inset-0 p-6 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="px-3 py-1 text-xs font-body text-secondary-foreground/70 bg-secondary-foreground/10 rounded-full">
              {project.category}
            </span>
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileHover={{ rotate: 45 }}
              className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ExternalLink className="w-4 h-4 text-secondary-foreground" />
            </motion.div>
          </div>
          
          <div>
            <h3 className="font-display text-2xl md:text-3xl text-secondary-foreground mb-2 group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <p className="font-body text-sm text-secondary-foreground/60">
              {project.description}
            </p>
          </div>
        </div>

        {/* Hover border effect */}
        <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/30 rounded-2xl transition-colors duration-300" />
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const titleRef = useRef(null);
  const isInView = useInView(titleRef, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-light py-32 md:py-48 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <motion.h2
          ref={titleRef}
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="font-display italic section-title text-secondary-foreground mb-16 md:mb-24"
        >
          Works
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
