import { useEffect, useState } from "react";
import { Bell, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "../lib/supabaseClient.js";

function normalizeExternalUrl(url) {
  if (!url) return "";
  if (/^https?:\/\//i.test(url)) return url;
  return `https://${url}`;
}

export default function AnnouncementBanner() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAnnouncement() {
      if (!supabase) {
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("announcements")
        .select("id,message,link_url,link_label,priority,created_at")
        .eq("active", true)
        .or(`expires_at.is.null,expires_at.gt.${new Date().toISOString()}`)
        .order("priority", { ascending: false })
        .order("created_at", { ascending: false });

      if (!error) setAnnouncements(data || []);
      setLoading(false);
    }

    fetchAnnouncement();
  }, []);

  if (loading || announcements.length === 0) return null;

  return (
    <section className="bg-ivory px-4 py-5 sm:px-8 lg:px-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-7xl border-l-4 border-gold bg-navy px-5 py-5 text-ivory shadow-lg"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold text-gold">
            <Bell size={20} />
          </span>
          <div>
            <p className="font-label text-xs font-extrabold uppercase tracking-[0.18em] text-gold">Announcements</p>
            <p className="mt-1 text-sm text-ivory/80">Latest academy updates</p>
          </div>
        </div>

        <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
          {announcements.map((announcement) => (
            <article
              key={announcement.id}
              className="min-w-[280px] flex-1 snap-start border border-gold/30 bg-white/[0.06] p-4 sm:min-w-[360px] lg:min-w-[420px]"
            >
              <p className="text-sm font-medium leading-6 sm:text-base">{announcement.message}</p>
              {announcement.link_url && announcement.link_label && (
                <a
                  href={normalizeExternalUrl(announcement.link_url)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex min-h-11 items-center gap-2 font-label text-xs font-extrabold uppercase tracking-[0.12em] text-gold"
                >
                  {announcement.link_label} <ArrowRight size={15} />
                </a>
              )}
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
