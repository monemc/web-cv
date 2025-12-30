import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, Send, Download, ArrowUpRight } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const contacts = [
    { 
      icon: Mail, 
      label: "Email", 
      value: "abbehruz07@gmail.com",
      href: "mailto:abbehruz07@gmail.com"
    },
    { 
      icon: Send, 
      label: "Telegram", 
      value: "@b_hruz",
      href: "https://t.me/b_hruz"
    },
    { 
      icon: Phone, 
      label: "Phone", 
      value: "+998 99 989 28 38",
      href: "tel:+998999892838"
    },
  ];

  return (
    <section id="contact" className="section-dark py-32 md:py-48 relative overflow-hidden">
      {/* Background glow */}
      <div 
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse 50% 50% at 50% 100%, hsl(212 100% 65% / 0.1), transparent)" }}
      />

      <div ref={ref} className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.h2
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="font-display italic section-title text-foreground mb-16 md:mb-24"
        >
          Let's Talk
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact info */}
          <div className="space-y-8">
            {contacts.map((contact, index) => (
              <motion.a
                key={contact.label}
                href={contact.href}
                target={contact.label === "Telegram" ? "_blank" : undefined}
                rel={contact.label === "Telegram" ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group flex items-center gap-6 p-6 glass luma-border-glow rounded-2xl hover:luma-glow transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <contact.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-body text-sm text-muted-foreground mb-1">{contact.label}</p>
                  <p className="font-body text-lg text-foreground group-hover:text-primary transition-colors">
                    {contact.value}
                  </p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </motion.a>
            ))}
          </div>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col justify-center gap-6"
          >
            <p className="font-display italic text-2xl md:text-3xl text-foreground mb-4">
              Ready to build something <span className="text-primary">amazing</span> together?
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="mailto:abbehruz07@gmail.com"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-full font-body font-medium hover:bg-primary/90 transition-colors luma-glow-strong"
              >
                <span>Hire Me</span>
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>

              <a
                href="#"
                className="group inline-flex items-center gap-3 px-8 py-4 glass luma-border rounded-full font-body font-medium hover:bg-foreground/5 transition-colors"
              >
                <Download className="w-5 h-5" />
                <span>Download CV</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
