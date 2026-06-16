import { motion } from "framer-motion";
import coachPhoto from "../../resources/chess coach.png";

const chips = ["AICF Certified", "FIDE Rated", "National Instructor", "7+ Yrs Coaching"];

export default function AboutCoach() {
  return (
    <section id="coach" className="section-shell bg-navy">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -34 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="relative rounded-full border-4 border-gold p-3 shadow-gold">
            <img
              src={coachPhoto}
              alt="Head coach Arsum Javaid"
              loading="lazy"
              className="aspect-square w-full rounded-full object-cover object-[50%_30%]"
            />
          </div>
          <span className="absolute bottom-8 right-2 rounded-full bg-gold px-5 py-2 font-label text-xs font-extrabold uppercase tracking-[0.12em] text-navy shadow-xl">
            FIDE Rated
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-label text-sm font-extrabold uppercase tracking-[0.18em] text-gold">Meet Your Coach</p>
          <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Arsum Javaid
          </h2>
          <p className="mt-2 font-heading text-xl italic text-gold">Founder and Head Trainer</p>
          <p className="mt-6 text-sm leading-7 text-ivory/90 sm:text-base lg:text-lg">
            Coach Arsum has spent seven years helping young players convert curiosity into disciplined tournament
            performance. His classes combine deep opening principles, tactical vision, endgame technique, and calm
            decision-making under pressure.
          </p>
          <p className="mt-4 text-sm leading-7 text-ivory/90 sm:text-base lg:text-lg">
            His coaching philosophy focuses on understanding chess deeply rather than relying on memorization alone. Students learn how to calculate accurately, evaluate positions confidently, and make strong decisions under pressure.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {chips.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-gold px-4 py-2 font-label text-xs font-bold uppercase tracking-[0.1em] text-gold"
              >
                {chip}
              </span>
            ))}
          </div>
          <blockquote className="mt-8 border-l-4 border-gold pl-5 font-heading text-xl italic leading-8 text-white">
            Every move is a chance to teach courage, patience, and clear thinking.
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
