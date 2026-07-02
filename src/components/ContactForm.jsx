import { useState } from "react";
import { Facebook, Instagram, Mail, MapPin, Phone, Send, Youtube } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { supabase } from "../lib/supabaseClient.js";

const contact = [
  { icon: Phone, label: "+91 7017520943" },
  {
    icon: Mail,
    label: "stellarchessacademy@gmail.com",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=stellarchessacademy@gmail.com"
  },
  { icon: MapPin, label: "Moradabad" }
];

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

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSaving(true);

    const form = new FormData(event.currentTarget);
    const payload = {
      name: form.get("name")?.toString().trim(),
      email: form.get("email")?.toString().trim() || null,
      phone: form.get("phone")?.toString().trim(),
      message: form.get("message")?.toString().trim() || null
    };

    if (!payload.name || !payload.phone) {
      setSaving(false);
      setError("Full name and phone number are required.");
      return;
    }

    if (!supabase) {
      setSaving(false);
      setError("Contact form is not configured yet.");
      return;
    }

    const { error: submitError } = await supabase.from("contact_submissions").insert(payload);
    setSaving(false);

    if (submitError) {
      const isDuplicate =
        submitError.code === "23505" || submitError.message.toLowerCase().includes("duplicate");
      setError(
        isDuplicate
          ? "This enquiry has already been submitted recently. We will contact you soon."
          : submitError.message
      );
      return;
    }

    setSent(true);
    event.currentTarget.reset();
    window.setTimeout(() => setSent(false), 3500);
  };

  return (
    <section id="contact" className="section-shell bg-ivory">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-label text-sm font-extrabold uppercase tracking-[0.18em] text-gold">Enroll Today</p>
          <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-5xl">
            Book a free trial class with Stellar Chess Academy.
          </h2>
          <p className="mt-5 text-sm leading-7 text-slateText sm:text-base lg:text-lg">
            Get in touch with us. Give a headstart to your child right away. 
          </p>
          <div className="mt-8 space-y-5">
            {contact.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-4 text-navy">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold text-gold">
                    <Icon size={20} />
                  </span>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-semibold transition hover:text-gold sm:text-base"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <span className="text-sm font-semibold sm:text-base">{item.label}</span>
                  )}
                </div>
              );
            })}
          </div>
          <div className="mt-8 flex gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Visit Stellar Chess Academy on ${social.label}`}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-gold transition hover:bg-gold hover:text-navy"
              >
                <Icon size={20} />
              </a>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <AnimatePresence>
            {sent && (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="absolute -top-14 left-0 right-0 bg-navy px-5 py-3 text-center font-label text-sm font-bold uppercase tracking-[0.08em] text-gold shadow-xl"
              >
                Trial request sent successfully.
              </motion.div>
            )}
          </AnimatePresence>
          {error && (
            <p className="mb-4 bg-white px-5 py-3 text-sm font-semibold text-navy shadow-lg">
              {error}
            </p>
          )}
          <form onSubmit={onSubmit} className="border-t-4 border-gold bg-white p-6 shadow-2xl sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <input className="min-h-11 border-0 border-b border-gold/60 bg-transparent px-1 py-3 outline-none focus:border-navy" name="name" placeholder="Full Name" autoComplete="name" required />
              <input className="min-h-11 border-0 border-b border-gold/60 bg-transparent px-1 py-3 outline-none focus:border-navy" name="email" type="email" placeholder="Email" autoComplete="email" />
              <input className="min-h-11 border-0 border-b border-gold/60 bg-transparent px-1 py-3 outline-none focus:border-navy" name="phone" type="tel" placeholder="Phone" autoComplete="tel" required />
              
              
              <textarea className="min-h-32 border-0 border-b border-gold/60 bg-transparent px-1 py-3 outline-none focus:border-navy sm:col-span-2" name="message" placeholder="Message" />
            </div>
            <button
              type="submit"
              disabled={saving}
              className="mt-8 flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-gold px-8 py-3 font-label text-sm font-extrabold uppercase tracking-[0.14em] text-navy transition hover:bg-navy hover:text-gold disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send size={18} />
              {saving ? "Submitting..." : "Submit"}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
