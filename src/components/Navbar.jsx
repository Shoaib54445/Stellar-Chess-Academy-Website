import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import academyLogo from "../../resources/Academy logo.png";

const links = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Coach", href: "/#coach", sectionId: "coach" },
  { label: "Programs", href: "/#programs", sectionId: "programs" },
  { label: "Benefits", href: "/#benefits", sectionId: "benefits" },
  { label: "Blog", href: "/blog", sectionId: "blog" },
  { label: "Reviews", href: "/#reviews", sectionId: "reviews" },
  { label: "Contact", href: "/#contact", sectionId: "contact" }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { threshold: [0.35, 0.55], rootMargin: "-20% 0px -45% 0px" }
    );

    links.forEach(({ sectionId }) => {
      const section = document.getElementById(sectionId);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const linkClass = (href) => {
    const id = href === "/blog" ? "blog" : href.split("#")[1];
    const isActive = location.pathname === "/blog" ? id === "blog" : active === id;
    return `relative flex min-h-11 items-center font-label text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:text-gold ${
      isActive ? "text-gold after:absolute after:bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-gold" : ""
    }`;
  };

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled || open ? "bg-navy shadow-xl" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-8 lg:h-20 lg:px-16">
        <a href="/" className="flex min-h-11 items-center" aria-label="Stellar Chess Academy home">
          <img
            src={academyLogo}
            alt="Stellar Chess Academy"
            className="h-10 w-auto object-contain sm:h-11 lg:h-14"
          />
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className={linkClass(link.href)}>
              {link.label}
            </a>
          ))}
          <a
            href="/#contact"
            className="tap-target rounded-full bg-gold px-6 py-3 font-label text-xs font-extrabold uppercase tracking-[0.12em] text-navy transition hover:bg-ivory"
          >
            Book Free Trial
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 text-gold lg:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-14 z-40 min-h-[calc(100vh-3.5rem)] bg-navy px-6 py-10 lg:hidden"
          >
            <div className="flex flex-col items-center gap-3">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 w-full items-center justify-center border-b border-gold/20 font-label text-sm font-bold uppercase tracking-[0.16em] text-gold"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/#contact"
                onClick={() => setOpen(false)}
                className="mt-6 flex min-h-11 w-full items-center justify-center rounded-full bg-gold px-6 py-3 font-label text-sm font-extrabold uppercase tracking-[0.12em] text-navy"
              >
                Book Free Trial
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
