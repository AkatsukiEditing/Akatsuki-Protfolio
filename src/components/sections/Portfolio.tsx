import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink } from "lucide-react";

const portfolioItems = [
  { id: 1, category: "Gaming", gradient: "from-accent via-deep to-dark", src: "/thumb.jpg", height: "h-64" },
  { id: 2, category: "Vlog", gradient: "from-deep to-accent", src: "/thumb.jpg", height: "h-48" },
  { id: 3, category: "Tutorial", gradient: "from-dark via-deep to-accent", src: "/thumb.jpg", height: "h-56" },
  { id: 4, category: "Podcast", gradient: "from-accent to-deep", src: "/thumb.jpg", height: "h-52" },
  { id: 5, category: "Review", gradient: "from-deep via-accent to-deep", src: "/thumb.jpg", height: "h-60" },
  { id: 6, category: "Music", gradient: "from-dark to-deep", src: "/thumb.jpg", height: "h-44" },
  { id: 7, category: "Gaming", gradient: "from-accent via-dark to-deep", src: "/thumb.jpg", height: "h-56" },
  { id: 8, category: "Lifestyle", gradient: "from-deep to-dark", src: "/thumb.jpg", height: "h-64" },
  { id: 9, category: "Tech", gradient: "from-accent to-dark", src: "/thumb.jpg", height: "h-48" },
  { id: 10, category: "Gaming", gradient: "from-accent via-deep to-dark", src: "/thumb.jpg", height: "h-64" },
];

const categories = ["All", "Gaming", "Vlog", "Tutorial", "Podcast", "Review", "Music"];

export function Portfolio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = activeCategory === "All" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <section id="portfolio" className="section-wrapper bg-[#141414] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      
      <div className="container mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-[#122C2C] text-accent text-sm font-medium mb-4">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[text-white/80] mb-4">
            Recent Work
          </h2>
          <p className="text-muted-foreground text-lg">
            A selection of thumbnails designed to capture attention and drive clicks.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-deep text-[#2563eb]"
                  : "bg-[#111827] text-muted-foreground hover:bg-accent/20 hover:text-deep"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              layout
              className="break-inside-avoid"
            >
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                className={`group relative ${item.height} rounded-2xl overflow-hidden cursor-pointer shadow-soft hover:shadow-elevated transition-all duration-300`}
              >
                {/* Show image if src exists */}
                {item.src ? (
                  <img
                    src={item.src}
                    alt={item.category}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  /* Otherwise show gradient */
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`} />
                )}

                {/* Overlay */}
                <div className="absolute inset-0 bg-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-soft font-medium">{item.category} Thumbnail</span>
                </div>

                {/* Badge */}
                <div className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-card/80 backdrop-blur-sm text-xs font-medium text-white">
                  {item.category}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4">
            Want to see more examples or discuss your project?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-[text-white/80] font-medium hover:text-accent transition-colors"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Let's Talk
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
