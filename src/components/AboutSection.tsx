import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Globe, Users, Calendar } from "lucide-react";
import aboutImage from "@/assets/about-team.jpg";

const stats = [
  { icon: Calendar, value: "22+", label: "Years of Excellence" },
  { icon: Globe, value: "3", label: "Countries" },
  { icon: Users, value: "500+", label: "Events Delivered" },
  { icon: Award, value: "100%", label: "Client Satisfaction" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-background relative overflow-hidden">
      {/* Subtle decorative line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-transparent to-primary/20" />

      <div className="container mx-auto" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-lg overflow-hidden">
              <img
                src={aboutImage}
                alt="Showtime Events team planning a premium event"
                className="w-full h-[500px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </div>
            {/* Gold accent corner */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-primary/30 rounded-br-lg" />
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-primary/30 rounded-tl-lg" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-primary font-sans text-sm tracking-[0.3em] uppercase font-medium">
              About Us
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6 leading-tight">
              A Legacy of{" "}
              <span className="gold-text">Excellence</span>
            </h2>
            <div className="gold-divider mb-8" />

            <div className="space-y-5 text-foreground/70 font-sans leading-relaxed">
              <p>
                For over 22 years, The Showtime has built a reputation of excellence
                in the events industry. We take pride in aiding businesses to craft
                their brand presence and achieve their goals through extraordinary
                event experiences.
              </p>
              <p>
                Our brand was conceptualized and founded in Lebanon in 2000. After
                local success, we expanded regionally — establishing our first
                international footprint in Kuwait in 2004. Adapting to the market
                and its unique requirements, we have become a trusted partner for
                corporate events, entertainment productions, and private celebrations
                across the Gulf region.
              </p>
              <p>
                From creating exceptional ideas to executing remarkable events, our
                team brings passion, precision, and decades of expertise to every
                project we undertake.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10 pt-10 border-t border-border">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  className="text-center"
                >
                  <stat.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                  <div className="font-display text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
