import { Clock, Facebook, Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";
import academyLogo from "../../resources/Academy logo.png";

const quickLinks = ["Home", "About", "Coach", "Benefits", "Reviews", "Contact"];
const programs = ["Beginner Batches", "Weekend Club", "Tournament Prep", "Private Coaching"];
const socialLinks = [
  {
    icon: Instagram,
    label: "Instagram",
    href: "https://www.instagram.com/stellarchessacademy?igsh=cTNiMWo1MXU3d3Vk&utm_source=qr"
  },
  {
    icon: Youtube,
    label: "YouTube",
    href: "https://youtube.com/@stellarchessacademy?si=wTKfz3V89h4nrjWS"
  },
  {
    icon: Facebook,
    label: "Facebook",
    href: "https://www.facebook.com/share/1Aozah8gtr/?mibextid=wwXIfr"
  }
];

export default function Footer() {
  return (
    <footer className="bg-[#071007] px-4 pt-10 text-ivory sm:px-8 sm:pt-12 lg:px-16 lg:pt-16">
      <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <a href="#home" className="flex min-h-11 items-center" aria-label="Stellar Chess Academy home">
            <img src={academyLogo} alt="Stellar Chess Academy" className="h-16 w-auto max-w-full object-contain" />
          </a>
          <p className="mt-4 text-sm leading-7 text-ivory/70">
            Prestigious chess coaching for focused children, ambitious teens, and tournament-ready players.
          </p>
          <div className="mt-5 flex gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Visit Stellar Chess Academy on ${social.label}`}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 text-gold transition hover:bg-gold hover:text-navy"
              >
                <Icon size={19} />
              </a>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="font-label text-sm font-extrabold uppercase tracking-[0.16em] text-gold">Quick Links</h3>
          <ul className="mt-4 space-y-3">
            {quickLinks.map((link) => (
              <li key={link}>
                <a className="inline-flex min-h-11 items-center text-sm text-ivory/75 hover:text-gold" href={`#${link.toLowerCase()}`}>
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-label text-sm font-extrabold uppercase tracking-[0.16em] text-gold">Programs</h3>
          <ul className="mt-4 space-y-3">
            {programs.map((program) => (
              <li key={program} className="flex min-h-11 items-center text-sm text-ivory/75">
                {program}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-label text-sm font-extrabold uppercase tracking-[0.16em] text-gold">Contact</h3>
          <div className="mt-4 space-y-4 text-sm text-ivory/75">
            <p className="flex gap-3"><Phone className="shrink-0 text-gold" size={18} /> +91 7017520943</p>
            <p className="flex gap-3">
              <Mail className="shrink-0 text-gold" size={18} />
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=stellarchessacademy@gmail.com"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-gold"
              >
                stellarchessacademy@gmail.com
              </a>
            </p>
            <p className="flex gap-3"><MapPin className="shrink-0 text-gold" size={18} /> Moradabad</p>
            <p className="flex gap-3"><Clock className="shrink-0 text-gold" size={18} /> Mon-Thu, 4 PM - 7 PM</p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-gold/50 py-5 sm:flex sm:items-center sm:justify-between">
        <p className="text-sm text-ivory/60">© 2026 Stellar Chess Academy. All rights reserved.</p>
        <a href="#contact" className="mt-3 inline-flex min-h-11 items-center text-sm text-ivory/60 hover:text-gold sm:mt-0">
          Privacy Policy
        </a>
      </div>
    </footer>
  );
}
