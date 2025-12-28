import { motion } from "framer-motion";
import { GradientButton } from "@/components/ui/GradientButton";
import { ArrowRight, Play } from "lucide-react";

const thumbnailPreviews = [
  { id: 1, gradient: "from-accent to-deep", src: "/thumb.jpg", label: "Gaming" },
  { id: 2, gradient: "from-deep to-dark", label: "Vlog" },
  { id: 3, gradient: "from-accent/80 to-accent", label: "Tutorial" },
  { id: 4, gradient: "from-dark to-deep", label: "Podcast" },
  { id: 5, gradient: "from-deep/80 to-accent", label: "Review" },
  { id: 6, gradient: "from-accent to-dark", label: "Music" },
];

export function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
      style={{
        background: "linear-gradient(to right, #090606 0%, #150808 50%, #150808 100%)",
      }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-deep/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-card/60 backdrop-blur-sm border border-accent/20 text-sm text-[#cbd5e1] mb-6"
            >
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              Professional YouTube Thumbnail Designer
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#982323] leading-tight mb-6"
            >
              Eye-Catching Thumbnails
              <br />
              <span className="bg-gradient-to-r from-accent to-deep bg-clip-text text-transparent font-[Italic] tracking-wider">That Get Clicks</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 italic"
            >
              Transform your YouTube presence with scroll-stopping thumbnails
              designed to maximize CTR and drive views.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-center lg:justify-start"
            >
              <GradientButton
                className="h-[50px] w-[220px] mx-auto sm:mx-0"
                variant="primary"
                size="lg"
                onClick={() => scrollToSection("#contact")}
              >
                <div className="flex items-center justify-center">
                  <h1 className="text-sm text-nowrap">Get Your Thumbnail</h1>
                  <ArrowRight className="w-5 h-4" />
                </div>
              </GradientButton>

              <GradientButton
                className="h-[50px] w-[200px] mx-auto sm:mx-0 bg-gray-500"
                variant="outline"
                size="lg"
                onClick={() => scrollToSection("#portfolio")}
              >
                <div className="flex items-center justify-center">
                  <Play className="mr-2 w-5 h-5" />
                  <h1 className="text-sm">View Portfolio</h1>
                </div>
              </GradientButton>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex gap-8 mt-12 justify-center lg:justify-start"
            >
              {[
                { value: "100+", label: "Projects" },
                { value: "98%", label: "Satisfaction" },
                { value: "24h", label: "Delivery" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-white/80">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Thumbnail Grid */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative"
          >
            <div className="grid grid-cols-3 gap-3 md:gap-4">
              {thumbnailPreviews.map((preview, index) => (
                <motion.div
                key={preview.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`aspect-video rounded-xl overflow-hidden shadow-medium cursor-pointer group relative`}
              >
                {/* Show thumbnail image if exists */}
                {preview.src ? (
                  <img
                    src={preview.src}
                    alt={preview.label}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  /* Otherwise show gradient background */
                  <div className={`absolute inset-0 bg-gradient-to-br ${preview.gradient}`} />
                )}
              
                {/* Label */}
                <div className="absolute bottom-2 left-2 px-2 py-1 rounded-md bg-card/80 backdrop-blur-sm text-xs font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  {preview.label}
                </div>
              </motion.div>
              
              ))}
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 }}
              className="absolute -bottom-4 -left-4 px-4 py-3 rounded-2xl bg-card shadow-elevated backdrop-blur-sm"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                  <span className="text-lg">🎨</span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">High CTR</div>
                  <div className="text-xs text-[#22c55e]">Click-optimized</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
