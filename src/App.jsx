import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { ArrowUp, MessageCircle } from "lucide-react";
import Navbar from "./components/Navbar.jsx";
import AnnouncementBanner from "./components/AnnouncementBanner.jsx";
import HeroBanner from "./components/HeroBanner.jsx";
import AboutAcademy from "./components/AboutAcademy.jsx";
import AboutCoach from "./components/AboutCoach.jsx";
import BenefitsSection from "./components/BenefitsSection.jsx";
import BlogTeaser from "./components/BlogTeaser.jsx";
import Testimonials from "./components/Testimonials.jsx";
import ContactForm from "./components/ContactForm.jsx";
import Footer from "./components/Footer.jsx";
import BlogList from "./pages/BlogList.jsx";
import BlogDetail from "./pages/BlogDetail.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import AdminGuard from "./pages/AdminGuard.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";

function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroBanner />
        <AnnouncementBanner />
        <AboutAcademy />
        <AboutCoach />
        <BenefitsSection />
        <BlogTeaser />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  const [showTop, setShowTop] = useState(false);
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-ivory font-body text-slateText">
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/blog" element={<BlogList />} />
        <Route path="/blog/:slug" element={<BlogDetail />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route element={<AdminGuard />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>
      </Routes>

      {!isAdmin && showTop && (
        <button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-24 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-gold text-navy shadow-gold transition hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-ivory sm:right-6"
        >
          <ArrowUp size={22} />
        </button>
      )}

      {!isAdmin && (
        <a
          aria-label="Chat on WhatsApp"
          href="https://wa.me/917017520943"
          target="_blank"
          rel="noreferrer"
          className="fixed bottom-8 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-gold text-navy shadow-gold transition hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-ivory sm:right-6"
        >
          <MessageCircle size={22} />
        </a>
      )}
    </div>
  );
}
