import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import { supabase } from "../lib/supabaseClient.js";
import { renderPlainMarkdown } from "../lib/blog.js";
import { formatDate } from "../lib/date.js";

const fallbackImage = "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=1400";

export default function BlogDetail() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPost() {
      if (!supabase) {
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("blogs")
        .select("*")
        .eq("slug", slug)
        .eq("published", true)
        .maybeSingle();

      if (!error && data) {
        setPost(data);
        if (data.category) {
          const { data: relatedPosts } = await supabase
            .from("blogs")
            .select("id,title,slug,cover_image_url,category,published_at,created_at")
            .eq("published", true)
            .eq("category", data.category)
            .neq("id", data.id)
            .order("priority", { ascending: false })
            .order("published_at", { ascending: false, nullsFirst: false })
            .limit(2);
          setRelated(relatedPosts || []);
        }
      }
      setLoading(false);
    }

    fetchPost();
  }, [slug]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-ivory font-body text-slateText">
      <Navbar />
      <main className="pt-14 lg:pt-20">
        {loading && <section className="section-shell min-h-[60vh] bg-ivory text-center font-semibold text-navy">Loading post...</section>}
        {!loading && !post && (
          <section className="section-shell flex min-h-[60vh] flex-col items-center justify-center bg-ivory text-center">
            <p className="font-label text-sm font-extrabold uppercase tracking-[0.18em] text-gold">Not Found</p>
            <h1 className="mt-3 font-heading text-4xl font-bold text-navy">This blog post is not available.</h1>
            <Link to="/blog" className="mt-8 rounded-full bg-gold px-6 py-3 font-label text-xs font-extrabold uppercase tracking-[0.12em] text-navy">
              Back to Blog
            </Link>
          </section>
        )}
        {!loading && post && (
          <>
            <article>
              <img
                src={post.cover_image_url || fallbackImage}
                alt=""
                loading="lazy"
                className="h-[340px] w-full bg-cream object-contain sm:h-[480px] lg:h-[560px]"
              />
              <div className="section-shell bg-ivory">
                <div className="mx-auto max-w-4xl">
                  <Link to="/blog" className="inline-flex min-h-11 items-center gap-2 font-label text-xs font-extrabold uppercase tracking-[0.12em] text-gold">
                    <ArrowLeft size={16} /> Back to Blog
                  </Link>
                  <div className="mt-6 flex flex-wrap items-center gap-3 font-label text-xs font-extrabold uppercase tracking-[0.12em] text-gold">
                    <span>{post.category || "Chess"}</span>
                    <span className="text-slateText">{formatDate(post.published_at || post.created_at)}</span>
                  </div>
                  <h1 className="mt-4 font-heading text-4xl font-bold leading-tight text-navy sm:text-5xl lg:text-6xl">
                    {post.title}
                  </h1>
                  <div
                    className="mt-8 space-y-6 text-base leading-8 text-slateText sm:text-lg [&_h2]:font-heading [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:text-navy [&_h3]:font-heading [&_h3]:text-2xl [&_h3]:font-bold [&_h3]:text-navy"
                    dangerouslySetInnerHTML={{ __html: renderPlainMarkdown(post.content || "") }}
                  />
                </div>
              </div>
            </article>

            {related.length > 0 && (
              <section className="section-shell bg-cream">
                <div className="mx-auto max-w-7xl">
                  <p className="font-label text-sm font-extrabold uppercase tracking-[0.18em] text-gold">Related Posts</p>
                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {related.map((item) => (
                      <Link key={item.id} to={`/blog/${item.slug}`} className="bg-white p-6 shadow-lg transition hover:-translate-y-1 hover:shadow-gold">
                        <p className="font-label text-xs font-extrabold uppercase tracking-[0.12em] text-gold">
                          {item.category || "Chess"} · {formatDate(item.published_at || item.created_at)}
                        </p>
                        <h2 className="mt-3 font-heading text-2xl font-bold text-navy">{item.title}</h2>
                      </Link>
                    ))}
                  </div>
                </div>
              </section>
            )}
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
