import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles, Building2, PartyPopper, Presentation, Music, Palette } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Corporate Events",
    description:
      "From board meetings to large-scale conferences, we deliver impeccable corporate experiences that reinforce your brand identity and engage your audience.",
  },
  {
    icon: PartyPopper,
    title: "Private Celebrations",
    description:
      "Weddings, anniversaries, and milestone celebrations designed with elegance and personal attention — creating moments that last a lifetime.",
  },
  {
    icon: Music,
    title: "Entertainment Productions",
    description:
      "World-class concerts, festivals, and live entertainment events with cutting-edge production, sound, and lighting design.",
  },
  {
    icon: Presentation,
    title: "Exhibitions & Trade Shows",
    description:
      "Custom booth design, exhibition management, and trade show production that showcases your brand with maximum impact.",
  },
  {
    icon: Palette,
    title: "Brand Experiences",
    description:
      "Product launches, brand activations, and immersive experiences that connect your audience to your brand story in unforgettable ways.",
  },
  {
    icon: Sparkles,
    title: "Event Consulting",
    description:
      "Strategic event planning, budgeting, and creative direction from concept to completion — ensuring every detail is flawless.",
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="section-padding bg-secondary/30 relative">
      <div className="container mx-auto" ref={ref}>
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-primary font-sans text-sm tracking-[0.3em] uppercase font-medium"
          >
            Our Services
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-4"
          >
            What We <span className="gold-text">Deliver</span>
          </motion.h2>
          <div className="gold-divider mx-auto mb-6" />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground font-sans"
          >
            From intimate gatherings to grand productions, we bring your vision to
            life with precision and artistry.
          </motion.p>
        </div>

        {/* Service cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
              className="glass-card rounded-lg p-8 group hover:border-primary/30 transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors duration-300">
                <service.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed font-sans">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
