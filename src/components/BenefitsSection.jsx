import { Brain, Eye, HeartPulse, Lightbulb, GraduationCap, Users } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
  {
    title: "Critical Thinking",
    icon: Brain,
    text: "Students learn to compare options, calculate consequences, and choose plans with purpose."
  },
  {
    title: "Focus & Concentration",
    icon: Eye,
    text: "Regular training builds attention span and the discipline to stay present through complex problems."
  },
  {
    title: "Emotional Resilience",
    icon: HeartPulse,
    text: "Chess teaches children to recover from setbacks, manage pressure, and return stronger."
  },
  {
    title: "Creative Problem Solving",
    icon: Lightbulb,
    text: "Every position invites imagination, pattern recognition, and flexible strategic thinking."
  },
  {
    title: "Academic Performance",
    icon: GraduationCap,
    text: "The habits behind chess success often support math, reading, memory, and classroom confidence."
  },
  {
    title: "Social Skills",
    icon: Users,
    text: "Students practice sportsmanship, respectful competition, and communication with peers."
  }
];

export default function BenefitsSection() {
  return (
    <section id="benefits" className="section-shell bg-cream">
      <span id="programs" className="block scroll-mt-20" aria-hidden="true" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-3xl text-center"
      >
        <p className="font-label text-sm font-extrabold uppercase tracking-[0.18em] text-gold">Benefits of Chess</p>
        <h2 className="mt-3 font-heading text-3xl font-bold text-navy sm:text-4xl lg:text-5xl">
          Skills that travel far beyond the board.
        </h2>
      </motion.div>

      <div className="mx-auto mt-10 grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((benefit, index) => {
          const Icon = benefit.icon;
          return (
            <motion.article
              key={benefit.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              className="border-l-4 border-gold bg-white p-6 shadow-lg transition hover:-translate-y-2 hover:shadow-gold"
            >
              <Icon className="text-gold" size={34} />
              <h3 className="mt-5 font-heading text-2xl font-bold text-navy">{benefit.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slateText sm:text-base">{benefit.text}</p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
