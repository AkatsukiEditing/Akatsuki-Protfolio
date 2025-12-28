import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Check, Sparkles } from "lucide-react";
import { GradientButton } from "@/components/ui/GradientButton";

const pricingPlans = [
  {
    name: "Basic",
    price: "$30",
    description: "Perfect for one-off projects",
    features: [
      "1 Thumbnail Design",
      "Standard Delivery (48h)",
      "2 Revision Rounds",
      "Source File Included",
    ],
    popular: false,
  },
  {
    name: "Standard",
    price: "$35",
    description: "Best value for regular creators",
    features: [
      "1 Thumbnail Design",
      "Faster Delivery (24h)",
      "4 Revisions Rounds",
      "Source File Included",
      "Simple A/B Variation",
    ],
    popular: true,
  },
  {
    name: "Premium",
    price: "$50",
    description: "For serious content creators",
    features: [
      "2 Thumbnail Designs",
      "Priority Delivery (12h)",
      "Unlimited Revisions",
      "Source Files Included",
      "Multiple A/B Variations",
      "Strategy Consultation",
    ],
    popular: false,
  },
];

export function Pricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="pricing" className="section-wrapper bg-card relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            Pricing
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white/80 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-muted-foreground text-lg">
            Choose the plan that fits your needs. No hidden fees, no surprises.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`relative group cursor-pointer ${plan.popular ? "md:-mt-4 md:mb-4" : ""}`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-deep text-soft text-sm font-medium shadow-medium">
                    <Sparkles className="w-4 h-4" />
                    Most Popular
                  </span>
                </div>
              )}

              <div
                className={`relative h-full p-6 md:p-8 rounded-3xl transition-all duration-300 ${
                  plan.popular
                    ? "glass-card bg-gradient-to-b from-accent/10 to-transparent border-2 border-accent/50 shadow-glow"
                    : "glass-card bg-gradient-to-b from-[#3f3f46]/10 to-[#18181b]/40 border-2 border-[#71717a]/50 shadow-none"
                }`}
              >
                <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[50%] h-[20px] bg-white/70 blur-[35px]" />
                {/* Plan Header */}
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-white/90 shadow-md mb-2">{plan.name}</h3>
                  <p className="text-white/45 text-sm mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl md:text-5xl font-bold text-white/80 shadow-md">{plan.price}</span>
                    <span className="text-white/45">/project</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-deep" />
                        <div className="absolute border-[5px] h-7 w-7 rounded-full border-black/50"></div>
                        
                      </div>
                      <span className="text-white text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <GradientButton
                  variant={plan.popular ? "primary" : "outline"}
                  size="md"
                  className="w-full"
                  onClick={scrollToContact}
                >
                  Get Started
                </GradientButton>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Custom pricing note */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-16 flex justify-center"
        >
          <div className="relative px-8 py-6 rounded-2xl bg-gradient-to-br from-accent/25 via-[#323232]/90 to-accent/10 shadow-xl border-2 border-accent/50 flex flex-col items-center max-w-xl w-full">
            <span className="absolute text-[#7e22ce] -top-5 left-1/2 -translate-x-1/2 inline-flex items-center px-4 py-1.5 rounded-full bg-accent text-xs font-semibold shadow-lg tracking-wide animate-bounce uppercase z-10">
              <svg width="18" height="18" viewBox="0 0 20 20" className="mr-2" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="10" cy="10" r="10" fill="#D97706"/>
                <path d="M7 10H13M10 7V13" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              Custom Solution
            </span>
            <span className="text-2xl font-bold text-white/90 mb-2 drop-shadow-lg">
            Need custom pricing?
            
            </span>
            <span className="text-muted-foreground text-md mb-4 text-center">
            Contact me and let’s bring your idea to life.
            </span>
            <a
              href="#contact"
              className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-accent to-deep text-white font-bold text-lg shadow-accent/40 shadow-lg hover:scale-105 transition-all outline-none ring-accent/80 focus-visible:ring-4 border border-accent/70"
              onClick={(e) => {
                e.preventDefault();
                scrollToContact();
              }}
            >
              Let's Discuss <span className="ml-2 animate-pulse">→</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
