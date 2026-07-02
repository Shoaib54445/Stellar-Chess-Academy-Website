import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import { supabase } from "../lib/supabaseClient.js";
import { formatDate } from "../lib/date.js";

const fallbackImage = "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=900";

function BlogCard({ post, featured = false }) {
  return (
    <article className={`bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-gold ${featured ? "lg:grid lg:grid-cols-2" : ""}`}>
      <Link to={`/blog/${post.slug}`} className="block focus:outline-none focus:ring-2 focus:ring-gold lg:contents">
        <img
          src={post.cover_image_url || fallbackImage}
          alt=""
          loading="lazy"
          className={`w-full bg-cream object-contain ${featured ? "h-72 lg:h-full" : "h-56"}`}
        />
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3 font-label text-xs font-extrabold uppercase tracking-[0.12em] text-gold">
            <span>{post.category || "Chess"}</span>
            <span className="text-slateText">{formatDate(post.published_at || post.created_at)}</span>
          </div>
          <h2 className={`${featured ? "text-3xl lg:text-5xl" : "text-2xl"} mt-4 font-heading font-bold leading-tight text-navy`}>
            {post.title}
          </h2>
          <p className="mt-4 text-sm leading-7 text-slateText sm:text-base">{post.excerpt}</p>
        </div>
      </Link>
    </article>
  );
}

export default function BlogList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  useEffect(() => {
    async function fetchPosts() {
      if (!supabase) {
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("blogs")
        .select("*")
        .eq("published", true)
        .order("priority", { ascending: false })
        .order("published_at", { ascending: false, nullsFirst: false })
        .order("created_at", { ascending: false });

      if (!error) setPosts(data || []);
      setLoading(false);
    }

    fetchPosts();
  }, []);

  const categories = useMemo(
    () => Array.from(new Set(posts.map((post) => post.category).filter(Boolean))).sort(),
    [posts]
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = category === "all" || post.category === category;
      const matchesQuery =
        !needle ||
        post.title?.toLowerCase().includes(needle) ||
        post.excerpt?.toLowerCase().includes(needle);
      return matchesCategory && matchesQuery;
    });
  }, [category, posts, query]);

  const [featured, ...remaining] = filtered;

  return (
    <div className="min-h-screen overflow-x-hidden bg-ivory font-body text-slateText">
      <Navbar />
      <main className="pt-14 lg:pt-20">
        <section className="section-shell bg-navy text-ivory">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-7xl"
          >
            <p className="font-label text-sm font-extrabold uppercase tracking-[0.18em] text-gold">Academy Blog</p>
            <h1 className="mt-3 font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Chess thinking, training notes, and academy stories.
            </h1>
          </motion.div>
        </section>

        <section className="section-shell bg-cream">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-4 sm:grid-cols-[1fr_240px]">
              <label className="relative block">
                <span className="sr-only">Search blog posts</span>
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" size={20} />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search posts"
                  className="min-h-11 w-full border border-gold/50 bg-white py-3 pl-12 pr-4 outline-none focus:border-navy"
                />
              </label>
              <label>
                <span className="sr-only">Filter by category</span>
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="min-h-11 w-full border border-gold/50 bg-white px-4 py-3 outline-none focus:border-navy"
                >
                  <option value="all">All categories</option>
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {loading && <p className="mt-10 text-center font-semibold text-navy">Loading posts...</p>}
            {!loading && filtered.length === 0 && (
              <p className="mt-10 text-center font-semibold text-navy">No published posts found.</p>
            )}
            {!loading && featured && (
              <div className="mt-10 space-y-6">
                <BlogCard post={featured} featured />
                {remaining.length > 0 && (
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {remaining.map((post) => (
                      <BlogCard key={post.id} post={post} />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
