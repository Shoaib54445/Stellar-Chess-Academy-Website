import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const slides = [
  {
    title: "Where Great Minds are Forged",
    text: "Expert chess coaching for all ages.",
    image: "https://images.unsplash.com/photo-1528819622765-d6bcf132f793?w=1600"
  },
  {
    title: "Nurturing the Next Generation of Thinkers",
    text: "Build focus, strategy and confidence.",
    image: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=1600"
  },
  {
    title: "Train Like a Champion",
    text: "FIDE-rated coaches. Real results.",
    image: "https://images.unsplash.com/photo-1604948501466-4e9c339b9c24?w=1600"
  }
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [touchStart, setTouchStart] = useState(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrent((value) => (value + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const goTo = (index) => setCurrent((index + slides.length) % slides.length);

  const onTouchEnd = (event) => {
    if (touchStart === null) return;
    const distance = touchStart - event.changedTouches[0].clientX;
    if (Math.abs(distance) > 45) goTo(current + (distance > 0 ? 1 : -1));
    setTouchStart(null);
  };

  return (
    <section
      id="home"
      className="group relative min-h-screen overflow-hidden bg-navy"
      onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
          className="absolute inset-0"
        >
          <motion.img
            src={slides[current].image}
            alt=""
            loading={current === 0 ? "eager" : "lazy"}
            className="h-full w-full object-cover"
            initial={{ scale: 1 }}
            animate={{ scale: 1.12 }}
            transition={{ duration: 6, ease: "easeOut" }}
          />
          <div className="absolute inset-0 bg-[rgba(23,43,28,0.68)]" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-4 pt-14 text-center sm:px-8 lg:px-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={slides[current].title}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="font-heading text-[2rem] font-extrabold leading-tight text-white sm:text-5xl lg:text-7xl">
              {slides[current].title}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-ivory sm:text-lg lg:text-xl">
              {slides[current].text}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#contact"
                className="tap-target w-full rounded-full bg-gold px-8 py-3 text-center font-label text-sm font-extrabold uppercase tracking-[0.14em] text-navy transition hover:bg-ivory sm:w-auto"
              >
                Join Now
              </a>
              <a
                href="#about"
                className="tap-target w-full rounded-full border border-gold px-8 py-3 text-center font-label text-sm font-extrabold uppercase tracking-[0.14em] text-gold transition hover:bg-gold hover:text-navy sm:w-auto"
              >
                Learn More
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => goTo(current - 1)}
        className="absolute left-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gold/70 text-gold opacity-0 transition hover:bg-gold hover:text-navy group-hover:opacity-100 lg:flex"
      >
        <ChevronLeft />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => goTo(current + 1)}
        className="absolute right-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gold/70 text-gold opacity-0 transition hover:bg-gold hover:text-navy group-hover:opacity-100 lg:flex"
      >
        <ChevronRight />
      </button>

      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-3">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => goTo(index)}
            className={`h-3 rounded-full transition-all ${current === index ? "w-9 bg-gold" : "w-3 bg-white/50"}`}
          />
        ))}
      </div>
    </section>
  );
}
