import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Palette, Zap, Target, Smartphone, RefreshCw, TrendingUp } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Custom Design",
    description: "Unique, eye-catching thumbnails tailored to your brand and content style.",
  },
  {
    icon: Target,
    title: "CTR Optimized",
    description: "Data-driven designs focused on maximizing click-through rates and engagement.",
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "Quick turnaround times without compromising on quality or creativity.",
  },
  {
    icon: Smartphone,
    title: "Mobile-First",
    description: "Designs that look stunning on every device, from phones to 4K displays.",
  },
  {
    icon: RefreshCw,
    title: "Revisions Included",
    description: "Unlimited feedback rounds until you're completely satisfied with the result.",
  },
  {
    icon: TrendingUp,
    title: "Growth Focused",
    description: "Strategic designs that help your channel grow and stand out from competitors.",
  },
];

export function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-wrapper bg-card relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="container mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            Services
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white/80 mb-4">
            What I Offer
          </h2>
          <p className="text-muted-foreground text-lg">
            I'm a thumbnail designer specializing in eye-catching YouTube thumbnails
            that increase CTR and views. Here's what you get when you work with me.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group p-6 rounded-2xl bg-soft/30 border border-border/50 hover:border-accent/30 hover:shadow-medium transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <service.icon className="w-6 h-6 text-[#0d9488]" />
              </div>
              <h3 className="text-lg font-semibold text-[#93c5fd] mb-2">{service.title}</h3>
              <p className="text-[#e5e7eb]">{service.description}</p>
            </motion.div>
          ))}
        </div>

        {/* About Block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 p-8 md:p-12 rounded-3xl glass-card"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-[#e5e7eb] mb-4">
                About <span className="text-red-500">Me</span>
              </h3>
              <p className="text-muted-foreground mb-6">
                With over 200 projects completed, I've helped YouTubers and content creators
                elevate their channels with thumbnails that don't just look good—they perform.
              </p>
              <p className="text-muted-foreground">
                Every thumbnail is crafted with intention, combining psychology, design principles,
                and platform-specific optimization to ensure your content gets the attention it deserves.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "100+", label: "Thumbnails Created" },
                { value: "50+", label: "Happy Clients" },
                { value: "15%", label: "Avg CTR Increase" },
                { value: "24h", label: "Fast Turnaround" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl bg-card/60 backdrop-blur-sm text-center"
                >
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-[#0d9488]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
