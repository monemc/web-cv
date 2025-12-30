import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Works", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-4" : "py-6"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className={`flex items-center justify-between rounded-full px-6 py-3 transition-all duration-500 ${
          scrolled ? "glass-dark luma-border" : ""
        }`}>
          {/* Logo */}
          <a href="#" className="font-display italic text-xl text-foreground hover:text-primary transition-colors">
            B.
          </a>

          {/* Nav items */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* CTA */}
          <a
            href="#contact"
            className="hidden md:inline-flex font-body text-sm px-5 py-2 bg-primary/10 text-primary border border-primary/30 rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            Let's Talk
          </a>

          {/* Mobile menu button */}
          <button className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5">
            <span className="w-6 h-0.5 bg-foreground" />
            <span className="w-6 h-0.5 bg-foreground" />
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;
