import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ahmad Al-Sabah",
    role: "CEO, Al-Sabah Holdings",
    text: "The Showtime transformed our annual corporate gala into an unforgettable experience. Their attention to detail and professionalism is unmatched in Kuwait.",
    rating: 5,
  },
  {
    name: "Fatima Al-Rashidi",
    role: "Brand Director, Gulf Retail Group",
    text: "We've trusted The Showtime with our product launches for over 5 years. They consistently deliver beyond expectations — a true partner in every sense.",
    rating: 5,
  },
  {
    name: "Mohammed Al-Khalidi",
    role: "Managing Partner, Khalidi Investments",
    text: "From concept to execution, The Showtime team demonstrated exceptional creativity and flawless project management. Highly recommended for premium events.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="testimonials" className="section-padding bg-secondary/30">
      <div className="container mx-auto" ref={ref}>
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-primary font-sans text-sm tracking-[0.3em] uppercase font-medium"
          >
            Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-4"
          >
            Client <span className="gold-text">Voices</span>
          </motion.h2>
          <div className="gold-divider mx-auto" />
        </div>

        {/* Testimonial cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.15 }}
              className="glass-card rounded-lg p-8 relative"
            >
              <Quote className="w-8 h-8 text-primary/20 absolute top-6 right-6" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground/80 text-sm font-sans leading-relaxed mb-6 italic">
                "{t.text}"
              </p>
              <div>
                <div className="font-display font-semibold text-foreground">{t.name}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
