import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, Mail, Instagram, Youtube, Twitter } from "lucide-react";
import { FaDiscord } from "react-icons/fa";
import { GradientButton } from "@/components/ui/GradientButton";
import { useToast } from "@/hooks/use-toast";
import emailjs from '@emailjs/browser';

const socialLinks = [
  { icon: Youtube, label: "YouTube", href: "https://www.youtube.com/@akatsukiediting", handle: "@akatsukidesign" },
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/akatsukiediting/?igsh=MXE4dmdseXQ0Y2d1OQ%3D%3D#", handle: "@akatsuki.design" },
  { icon: Twitter, label: "X / Twitter", href: "https://x.com/AkatsukiEditing?t=7Xv5F8pNb3xs0Yj3ON-C9g&s=09", handle: "@akatsukidesign" },
  { icon: FaDiscord, label: "Discord", href: "https://discord.com/users/1279339520076283978", handle: "@akatsukidesign" },
];

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    channelLink: "",
    package: "",
    message: "",
  });

  const handleSubmit = async () => {
    // Validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Missing fields",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Send email using EmailJS
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          channel_link: formData.channelLink || 'Not provided',
          package: formData.package || 'Not selected',
          message: formData.message,
          to_email: 'akatsukiediting@gmail.com',
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      toast({
        title: "Message sent!",
        description: "Thanks for reaching out. I'll get back to you within 24 hours.",
      });
      
      setFormData({ name: "", email: "", channelLink: "", package: "", message: "" });
    } catch (error) {
      console.error('EmailJS Error:', error);
      toast({
        title: "Failed to send message",
        description: "Something went wrong. Please try again or email me directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="section-wrapper bg-[#141414] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-deep/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      
      <div className="container mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            Contact
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white/80 mb-4">
            Let's Create Together
          </h2>
          <p className="text-muted-foreground text-lg">
            Ready to level up your YouTube game? Get in touch and let's make thumbnails that get clicks.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-white/80 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-card border border-border/50 text-white/80 placeholder:text-muted-foreground focus:outline-none"
                    placeholder="Your name"
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-card border border-border/50 text-white/80 placeholder:text-muted-foreground focus:outline-none"
                    placeholder="your@email.com"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="channelLink" className="block text-sm font-medium text-white/80 mb-2">
                    Reference Link
                  </label>
                  <input
                    type="url"
                    id="channelLink"
                    name="channelLink"
                    value={formData.channelLink}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-card border border-border/50 text-white/80 placeholder:text-muted-foreground focus:outline-none"
                    placeholder="Link🔗"
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label htmlFor="package" className="block text-sm font-medium text-white/80 mb-2">
                    Preferred Package
                  </label>
                  <select
                    id="package"
                    name="package"
                    value={formData.package}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-card border border-border/50 text-[#54bbbb] focus:outline-none"
                    disabled={isSubmitting}
                  >
                    <option value="">Select a package</option>
                    <option value="basic">Basic - $30</option>
                    <option value="standard">Standard - $35</option>
                    <option value="premium">Premium - $50</option>
                    <option value="custom">Custom Pricing - Tell In Message Box</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-white/80 mb-2">
                  Message / Requirements
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-card border border-border/50 text-white/80 placeholder:text-muted-foreground focus:outline-none resize-none"
                  placeholder="Tell me about your project, video topic, and any specific requirements..."
                  disabled={isSubmitting}
                />
              </div>

              <GradientButton 
                onClick={handleSubmit}
                variant="primary" 
                size="sm" 
                className="w-full md:w-auto"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <Send className="ml-2 w-5 h-5" />
              </GradientButton>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Email */}
            <div className="p-6 rounded-2xl bg-card/60 backdrop-blur-sm border border-border/50">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-white/80" />
                </div>
                <div>
                  <h4 className="font-semibold text-white/80">Email</h4>
                  <p className="text-muted-foreground text-sm">Usually reply within 24h</p>
                </div>
              </div>
              <a
                href="mailto:akatsukiediting@gmail.com"
                className="text-white/80 font-medium hover:text-accent transition-colors"
              >
                akatsukiediting@gmail.com
              </a>
            </div>

            {/* Socials */}
            <div className="p-6 rounded-2xl bg-card/60 backdrop-blur-sm border border-border/50">
              <h4 className="font-semibold text-white/80 mb-4">Connect</h4>
              <div className="space-y-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-accent/10 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                      <social.icon className="w-5 h-5 text-white/80" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white/80">{social.label}</div>
                      <div className="text-xs text-muted-foreground">{social.handle}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Response time */}
            <div className="p-4 rounded-xl bg-accent/10 border border-accent/20">
              <p className="text-sm text-white/80">
                <span className="font-semibold">Quick Response</span>
                <br />
                <span className="text-muted-foreground">
                  I typically respond within 12-24 hours. For urgent projects, mention it in your message!
                </span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}