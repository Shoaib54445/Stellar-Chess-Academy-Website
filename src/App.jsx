import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import Navbar from "./components/Navbar.jsx";
import HeroBanner from "./components/HeroBanner.jsx";
import AboutAcademy from "./components/AboutAcademy.jsx";
import AboutCoach from "./components/AboutCoach.jsx";
import BenefitsSection from "./components/BenefitsSection.jsx";
import Testimonials from "./components/Testimonials.jsx";
import ContactForm from "./components/ContactForm.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-ivory font-body text-slateText">
      <Navbar />
      <main>
        <HeroBanner />
        <AboutAcademy />
        <AboutCoach />
        <BenefitsSection />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />

      {showTop && (
        <button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-24 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-gold text-navy shadow-gold transition hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-ivory sm:right-6"
        >
          <ArrowUp size={22} />
        </button>
      )}

      <a
        aria-label="Chat on WhatsApp"
        href="https://wa.me/917017520943"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-8 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-gold text-navy shadow-gold transition hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-ivory sm:right-6"
      >
        <MessageCircle size={22} />
      </a>
    </div>
  );
}
