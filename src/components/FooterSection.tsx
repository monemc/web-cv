import { motion } from "framer-motion";

const FooterSection = () => {
  return (
    <footer className="section-dark py-24 relative overflow-hidden">
      {/* Large background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.03 }}
          transition={{ duration: 1 }}
          className="font-display italic text-[25vw] text-foreground whitespace-nowrap select-none"
        >
          Behruz
        </motion.span>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center md:text-left"
          >
            <h3 className="font-display italic text-3xl text-foreground">Behruz</h3>
            <p className="font-body text-sm text-muted-foreground mt-2">
              Web3 Full Stack Developer
            </p>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-8"
          >
            <a href="#about" className="font-body text-sm text-muted-foreground hover:text-primary transition-colors">
              About
            </a>
            <a href="#skills" className="font-body text-sm text-muted-foreground hover:text-primary transition-colors">
              Skills
            </a>
            <a href="#projects" className="font-body text-sm text-muted-foreground hover:text-primary transition-colors">
              Works
            </a>
            <a href="#contact" className="font-body text-sm text-muted-foreground hover:text-primary transition-colors">
              Contact
            </a>
          </motion.div>

          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body text-sm text-muted-foreground"
          >
            © 2024 Behruz Abdurahmonov
          </motion.p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
