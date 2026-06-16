import { motion } from "framer-motion";

const stats = ["200+ Students", "FIDE Certified Coaches", "50+ Winners", "7+ Years"];

export default function AboutAcademy() {
  return (
    <section id="about" className="section-shell bg-ivory">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-label text-sm font-extrabold uppercase tracking-[0.18em] text-gold">Who We Are</p>
          <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-5xl">
            A disciplined home for ambitious chess learners.
          </h2>
          <p className="mt-6 text-sm leading-7 text-slateText sm:text-base lg:text-lg">
            Stellar Chess Academy blends classical chess instruction with modern training methods for students from
            their first moves to rated tournament preparation. Our structured pathways help every learner build clarity,
            patience, calculation, and confidence.
          </p>
          <p className="mt-4 text-sm leading-7 text-slateText sm:text-base lg:text-lg">
            Guided by FIDE-rated coaches and AICF-aligned training standards, the academy supports young players through
            group classes, private mentoring, tournament analysis, and performance-focused practice.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div key={stat} className="border border-gold/60 bg-white px-4 py-5 text-center shadow-sm">
                <p className="font-heading text-2xl font-bold text-navy sm:text-3xl">{stat.split(" ")[0]}</p>
                <p className="mt-1 font-label text-xs font-bold uppercase tracking-[0.12em] text-slateText">
                  {stat.replace(stat.split(" ")[0], "").trim() || "Excellence"}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 34 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="absolute -bottom-4 -right-4 h-full w-full border-4 border-gold sm:-bottom-6 sm:-right-6" />
          <img
            src="https://images.unsplash.com/photo-1580541832626-2a7131ee809f?w=900"
            alt="Chess academy students studying a game"
            loading="lazy"
            className="relative z-10 h-[320px] w-full object-cover shadow-2xl sm:h-[420px] lg:h-[540px]"
          />
        </motion.div>
      </div>
    </section>
  );
}
