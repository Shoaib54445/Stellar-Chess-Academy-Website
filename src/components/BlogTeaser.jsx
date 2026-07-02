import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "../lib/supabaseClient.js";
import { formatDate } from "../lib/date.js";

export default function BlogTeaser() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function fetchPosts() {
      if (!supabase) return;

      const { data, error } = await supabase
        .from("blogs")
        .select("id,title,slug,cover_image_url,category,priority,published_at,created_at")
        .eq("published", true)
        .order("priority", { ascending: false })
        .order("published_at", { ascending: false, nullsFirst: false })
        .limit(3);

      if (!error) setPosts(data || []);
    }

    fetchPosts();
  }, []);

  if (posts.length === 0) return null;

  return (
    <section className="section-shell bg-ivory">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-7xl"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-label text-sm font-extrabold uppercase tracking-[0.18em] text-gold">From the Blog</p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-navy sm:text-4xl lg:text-5xl">
              Fresh ideas from the academy.
            </h2>
          </div>
          <Link
            to="/blog"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-gold px-5 font-label text-xs font-extrabold uppercase tracking-[0.12em] text-gold transition hover:bg-gold hover:text-navy"
          >
            View all <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              className="bg-white shadow-lg transition hover:-translate-y-2 hover:shadow-gold"
            >
              <Link to={`/blog/${post.slug}`} className="block focus:outline-none focus:ring-2 focus:ring-gold">
                <img
                  src={post.cover_image_url || "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=900"}
                  alt=""
                  loading="lazy"
                  className="h-56 w-full bg-cream object-contain"
                />
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-3 font-label text-xs font-extrabold uppercase tracking-[0.12em] text-gold">
                    <span>{post.category || "Chess"}</span>
                    <span className="text-slateText">{formatDate(post.published_at || post.created_at)}</span>
                  </div>
                  <h3 className="mt-4 font-heading text-2xl font-bold leading-tight text-navy">{post.title}</h3>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
