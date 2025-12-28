import { motion } from "framer-motion";
import { Instagram, Youtube, Twitter, Heart } from "lucide-react";
import { FaDiscord } from "react-icons/fa";

const socialLinks = [
  { icon: Youtube, href: "https://www.youtube.com/@akatsukiediting", label: "YouTube" },
  { icon: Instagram, href: "https://www.instagram.com/akatsukiediting/?igsh=MXE4dmdseXQ0Y2d1OQ%3D%3D#", label: "Instagram" },
  { icon: Twitter, href: "https://x.com/AkatsukiEditing?t=7Xv5F8pNb3xs0Yj3ON-C9g&s=09", label: "Twitter" },
  { icon: FaDiscord, href: "https://discord.com/users/1279339520076283978", label: "Discord" },
];

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Pricing", href: "#pricing" },
  { name: "Contact", href: "#contact" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-dark text-soft/80 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-accent/10 rounded-full blur-3xl -translate-y-1/2" />
      
      <div className="container mx-auto px-4 md:px-8 py-16 relative z-10">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <a href="#home" className="text-2xl font-bold text-soft tracking-tight mb-4 inline-block">
              Akatsuki Design
            </a>
            <p className="text-soft/60 mb-6 max-w-xs">
              Professional YouTube thumbnail designer helping creators stand out and get more clicks.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-xl bg-soft/10 flex items-center justify-center hover:bg-accent/20 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-soft font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-soft/60 hover:text-accent transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-soft font-semibold mb-4">Get in Touch</h4>
            <ul className="space-y-3 text-soft/60">
              <li>
                <a href="mailto:akatsukiediting@gmail.com" className="hover:text-accent transition-colors">
                akatsukiediting@gmail.com
                </a>
              </li>
              <li>Response time: 12-24 hours</li>
              <li>Available for freelance projects</li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="pt-8 border-t border-soft/10 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-soft/40 text-sm">
            © {currentYear} Akatsuki Design. All rights reserved.
          </p>
          <p className="text-soft/40 text-sm flex items-center gap-1">
            Crafted with <Heart className="w-4 h-4 text-accent" /> for creators
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
