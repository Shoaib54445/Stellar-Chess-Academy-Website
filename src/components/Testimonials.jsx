import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "../lib/supabaseClient.js";

const defaultReviews = [
  {
    id: "default-1",
    text: "Our daughter became more focused within weeks. The coaching is structured, kind, and genuinely premium.",
    name: "Priya Sharma",
    child: "Parent of Aarav, age 9",
    rating: 5
  },
  {
    id: "default-2",
    text: "Tournament analysis sessions changed everything for my son. He now understands why moves work.",
    name: "Rohan Kapoor",
    child: "Parent of Vihaan, age 12",
    rating: 5
  },
  {
    id: "default-3",
    text: "Stellar Chess Academy gives children confidence without pressure. The classes are beautifully run.",
    name: "Meera Nair",
    child: "Parent of Anika, age 8",
    rating: 5
  },
  {
    id: "default-4",
    text: "The coaches balance fundamentals and competition prep perfectly. We saw real progress in three months.",
    name: "Siddharth Rao",
    child: "Parent of Kabir, age 11",
    rating: 5
  },
  {
    id: "default-5",
    text: "My child looks forward to every class. The feedback after each game is practical and encouraging.",
    name: "Nisha Iyer",
    child: "Parent of Tara, age 10",
    rating: 5
  }
];

function getVisibleCount() {
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

export default function Testimonials() {
  const [reviews, setReviews] = useState(defaultReviews);
  const [visible, setVisible] = useState(1);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touchStart, setTouchStart] = useState(null);

  const maxIndex = useMemo(() => Math.max(0, reviews.length - visible), [reviews.length, visible]);

  useEffect(() => {
    async function fetchReviews() {
      if (!supabase) return;
      const { data, error } = await supabase
        .from("reviews")
        .select("id,text,name,child,rating,priority,active,created_at")
        .eq("active", true)
        .order("priority", { ascending: false })
        .order("created_at", { ascending: false });

      if (!error && data?.length) setReviews(data);
    }

    fetchReviews();
  }, []);

  useEffect(() => {
    const update = () => setVisible(getVisibleCount());
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    setIndex((value) => Math.min(value, maxIndex));
  }, [maxIndex]);

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(() => {
      setIndex((value) => (value >= maxIndex ? 0 : value + 1));
    }, 4500);
    return () => window.clearInterval(timer);
  }, [maxIndex, paused]);

  const move = (direction) => {
    setIndex((value) => {
      if (direction > 0) return value >= maxIndex ? 0 : value + 1;
      return value <= 0 ? maxIndex : value - 1;
    });
  };

  const onTouchEnd = (event) => {
    if (touchStart === null) return;
    const distance = touchStart - event.changedTouches[0].clientX;
    if (Math.abs(distance) > 40) move(distance > 0 ? 1 : -1);
    setTouchStart(null);
  };

  return (
    <section id="reviews" className="section-shell bg-navy">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-3xl text-center"
      >
        <p className="font-label text-sm font-extrabold uppercase tracking-[0.18em] text-gold">Parents&apos; Reviews</p>
        <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
          Trusted by families who value serious growth.
        </h2>
      </motion.div>

      <div
        className="mx-auto mt-10 max-w-7xl"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
        onTouchEnd={onTouchEnd}
      >
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${index * (100 / visible)}%)` }}
          >
            {reviews.map((review) => (
              <article key={review.id || review.name} className="shrink-0 px-2" style={{ width: `${100 / visible}%` }}>
                <div className="h-full border border-gold/50 bg-white/[0.07] p-6 shadow-xl backdrop-blur-md">
                  <div className="font-heading text-6xl leading-none text-gold">&ldquo;</div>
                  <p className="min-h-32 text-sm italic leading-7 text-white sm:text-base lg:text-lg">{review.text}</p>
                  <div className="mt-5 text-gold" aria-label={`${review.rating || 5} star rating`}>
                    {"★".repeat(review.rating || 5)}
                  </div>
                  <div className="my-5 h-px bg-gold/50" />
                  <p className="font-label text-sm font-extrabold uppercase tracking-[0.12em] text-white">
                    {review.name}
                  </p>
                  <p className="mt-2 text-sm text-ivory/70">{review.child}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-4">
          <button
            type="button"
            aria-label="Previous review"
            onClick={() => move(-1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold text-gold transition hover:bg-gold hover:text-navy"
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            aria-label="Next review"
            onClick={() => move(1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold text-gold transition hover:bg-gold hover:text-navy"
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
