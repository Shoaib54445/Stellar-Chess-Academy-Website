import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Edit, LogOut, Plus, Trash2, Upload } from "lucide-react";
import academyLogo from "../../resources/Academy logo.png";
import { signOut } from "../lib/auth.js";
import { slugify, storagePathFromPublicUrl } from "../lib/blog.js";
import { formatDate, formatDateTimeLocal, fromDateTimeLocal } from "../lib/date.js";
import { supabase } from "../lib/supabaseClient.js";

const emptyBlog = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  category: "",
  cover_image_url: "",
  priority: 0,
  published: false
};

const emptyAnnouncement = {
  message: "",
  link_url: "",
  link_label: "",
  priority: 0,
  active: true,
  expires_at: ""
};

const emptyReview = {
  text: "",
  name: "",
  child: "",
  rating: 5,
  priority: 0,
  active: true
};

function StatusMessage({ message }) {
  if (!message) return null;
  return <p className="rounded-full bg-ivory px-4 py-3 text-sm font-semibold text-navy">{message}</p>;
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("blogs");
  const [blogs, setBlogs] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [blogForm, setBlogForm] = useState(emptyBlog);
  const [editingBlogId, setEditingBlogId] = useState(null);
  const [announcementForm, setAnnouncementForm] = useState(emptyAnnouncement);
  const [editingAnnouncementId, setEditingAnnouncementId] = useState(null);
  const [reviewForm, setReviewForm] = useState(emptyReview);
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);

  async function loadData() {
    if (!supabase) {
      setLoading(false);
      setMessage("Supabase is not configured.");
      return;
    }

    const [{ data: blogData }, { data: announcementData }, { data: reviewData, error: reviewError }] = await Promise.all([
      supabase.from("blogs").select("*").order("priority", { ascending: false }).order("created_at", { ascending: false }),
      supabase.from("announcements").select("*").order("priority", { ascending: false }).order("created_at", { ascending: false }),
      supabase.from("reviews").select("*").order("priority", { ascending: false }).order("created_at", { ascending: false })
    ]);
    setBlogs(blogData || []);
    setAnnouncements(announcementData || []);
    if (!reviewError) setReviews(reviewData || []);
    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  const liveAnnouncementId = useMemo(() => {
    const now = Date.now();
    return announcements
      .filter((item) => item.active && (!item.expires_at || new Date(item.expires_at).getTime() > now))
      .sort((a, b) => b.priority - a.priority || new Date(b.created_at) - new Date(a.created_at))[0]?.id;
  }, [announcements]);

  const logout = async () => {
    await signOut();
    navigate("/admin/login", { replace: true });
  };

  const startBlog = (blog = emptyBlog) => {
    setMessage("");
    setEditingBlogId(blog.id || null);
    setBlogForm({
      title: blog.title || "",
      slug: blog.slug || "",
      excerpt: blog.excerpt || "",
      content: blog.content || "",
      category: blog.category || "",
      cover_image_url: blog.cover_image_url || "",
      priority: blog.priority ?? 0,
      published: Boolean(blog.published),
      published_at: blog.published_at || null
    });
  };

  const updateBlogTitle = (value) => {
    setBlogForm((current) => ({
      ...current,
      title: value,
      slug: current.slug && editingBlogId ? current.slug : slugify(value)
    }));
  };

  const uploadCover = async (file) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setMessage("Cover image must be 5MB or smaller.");
      return;
    }
    if (!file.type.startsWith("image/")) {
      setMessage("Please choose a valid image file.");
      return;
    }

    setSaving(true);
    const path = `${Date.now()}-${slugify(file.name)}`;
    const { error } = await supabase.storage.from("blog-images").upload(path, file, { upsert: true });
    if (error) {
      setMessage(error.message);
      setSaving(false);
      return;
    }
    const { data } = supabase.storage.from("blog-images").getPublicUrl(path);
    setBlogForm((current) => ({ ...current, cover_image_url: data.publicUrl }));
    setMessage("Cover image uploaded.");
    setSaving(false);
  };

  const saveBlog = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    const payload = {
      title: blogForm.title.trim(),
      slug: blogForm.slug.trim() || slugify(blogForm.title),
      excerpt: blogForm.excerpt.trim(),
      content: blogForm.content,
      category: blogForm.category.trim(),
      cover_image_url: blogForm.cover_image_url,
      priority: Number(blogForm.priority || 0),
      published: blogForm.published,
      updated_at: new Date().toISOString()
    };
    if (blogForm.published && !blogForm.published_at) payload.published_at = new Date().toISOString();

    const request = editingBlogId
      ? supabase.from("blogs").update(payload).eq("id", editingBlogId)
      : supabase.from("blogs").insert({ id: crypto.randomUUID(), ...payload });
    const { error } = await request;
    setSaving(false);
    if (error) {
      setMessage(error.message);
      return;
    }
    setMessage("Blog post saved.");
    setBlogForm(emptyBlog);
    setEditingBlogId(null);
    loadData();
  };

  const deleteBlog = async (blog) => {
    setSaving(true);
    const imagePath = storagePathFromPublicUrl(blog.cover_image_url);
    const { error } = await supabase.from("blogs").delete().eq("id", blog.id);
    if (!error && imagePath) await supabase.storage.from("blog-images").remove([imagePath]);
    setSaving(false);
    setConfirmDelete(null);
    setMessage(error ? error.message : "Blog post deleted.");
    loadData();
  };

  const startAnnouncement = (announcement = emptyAnnouncement) => {
    setMessage("");
    setEditingAnnouncementId(announcement.id || null);
    setAnnouncementForm({
      message: announcement.message || "",
      link_url: announcement.link_url || "",
      link_label: announcement.link_label || "",
      priority: announcement.priority ?? 0,
      active: announcement.active ?? true,
      expires_at: formatDateTimeLocal(announcement.expires_at)
    });
  };

  const saveAnnouncement = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    const expiresAt = fromDateTimeLocal(announcementForm.expires_at);
    if (expiresAt && new Date(expiresAt).getTime() <= Date.now()) {
      setSaving(false);
      setMessage("Expiry must be in the future.");
      return;
    }
    const payload = {
      message: announcementForm.message.trim(),
      link_url: announcementForm.link_url.trim() || null,
      link_label: announcementForm.link_label.trim() || null,
      priority: Number(announcementForm.priority || 0),
      active: Boolean(announcementForm.active),
      expires_at: expiresAt
    };
    const request = editingAnnouncementId
      ? supabase.from("announcements").update(payload).eq("id", editingAnnouncementId)
      : supabase.from("announcements").insert({ id: crypto.randomUUID(), ...payload });
    const { error } = await request;
    setSaving(false);
    if (error) {
      setMessage(error.message);
      return;
    }
    setMessage("Announcement saved.");
    setAnnouncementForm(emptyAnnouncement);
    setEditingAnnouncementId(null);
    loadData();
  };

  const deleteAnnouncement = async (announcement) => {
    setSaving(true);
    const { error } = await supabase.from("announcements").delete().eq("id", announcement.id);
    setSaving(false);
    setConfirmDelete(null);
    setMessage(error ? error.message : "Announcement deleted.");
    loadData();
  };

  const startReview = (review = emptyReview) => {
    setMessage("");
    setEditingReviewId(review.id || null);
    setReviewForm({
      text: review.text || "",
      name: review.name || "",
      child: review.child || "",
      rating: review.rating ?? 5,
      priority: review.priority ?? 0,
      active: review.active ?? true
    });
  };

  const saveReview = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    const payload = {
      text: reviewForm.text.trim(),
      name: reviewForm.name.trim(),
      child: reviewForm.child.trim(),
      rating: Math.max(1, Math.min(5, Number(reviewForm.rating || 5))),
      priority: Number(reviewForm.priority || 0),
      active: Boolean(reviewForm.active)
    };
    const request = editingReviewId
      ? supabase.from("reviews").update(payload).eq("id", editingReviewId)
      : supabase.from("reviews").insert({ id: crypto.randomUUID(), ...payload });
    const { error } = await request;
    setSaving(false);
    if (error) {
      setMessage(error.message);
      return;
    }
    setMessage("Review saved.");
    setReviewForm(emptyReview);
    setEditingReviewId(null);
    loadData();
  };

  const deleteReview = async (review) => {
    setSaving(true);
    const { error } = await supabase.from("reviews").delete().eq("id", review.id);
    setSaving(false);
    setConfirmDelete(null);
    setMessage(error ? error.message : "Review deleted.");
    loadData();
  };

  return (
    <div className="min-h-screen bg-cream font-body text-slateText">
      <header className="bg-navy px-4 py-4 text-ivory sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link to="/" className="flex min-h-11 items-center gap-4">
            <img src={academyLogo} alt="Stellar Chess Academy" className="h-12 w-auto object-contain" />
            <span className="font-label text-sm font-extrabold uppercase tracking-[0.18em] text-gold">Admin</span>
          </Link>
          <button
            type="button"
            onClick={logout}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-gold px-5 font-label text-xs font-extrabold uppercase tracking-[0.12em] text-gold transition hover:bg-gold hover:text-navy"
          >
            <LogOut size={16} /> Log out
          </button>
        </div>
      </header>

      <main className="section-shell">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-label text-sm font-extrabold uppercase tracking-[0.18em] text-gold">Content Studio</p>
              <h1 className="mt-3 font-heading text-4xl font-bold text-navy">Manage website updates.</h1>
            </div>
            <div className="flex gap-3">
              {["blogs", "announcements", "reviews"].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTab(item)}
                  className={`min-h-11 rounded-full px-5 font-label text-xs font-extrabold uppercase tracking-[0.12em] ${
                    tab === item ? "bg-gold text-navy" : "border border-gold text-gold"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6"><StatusMessage message={message} /></div>
          {loading ? <p className="mt-10 font-semibold text-navy">Loading admin data...</p> : null}

          {!loading && tab === "blogs" && (
            <section className="mt-8 grid gap-8 lg:grid-cols-[1fr_420px]">
              <div className="bg-white p-5 shadow-lg">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-heading text-3xl font-bold text-navy">Blog Posts</h2>
                  <button onClick={() => startBlog()} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gold px-4 font-label text-xs font-extrabold uppercase tracking-[0.12em] text-navy">
                    <Plus size={16} /> New post
                  </button>
                </div>
                {blogs.length === 0 ? <p className="mt-8 text-sm font-semibold">No blog posts yet. Create your first one.</p> : null}
                <div className="mt-6 space-y-4">
                  {blogs.map((blog) => (
                    <article key={blog.id} className="grid gap-4 border border-gold/30 p-4 sm:grid-cols-[96px_1fr_auto] sm:items-center">
                      <img src={blog.cover_image_url || "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=300"} alt="" className="h-24 w-24 bg-cream object-contain" />
                      <div>
                        <h3 className="font-heading text-2xl font-bold text-navy">{blog.title}</h3>
                        <p className="mt-1 text-sm">{blog.category || "Uncategorized"} · Priority {blog.priority ?? 0} · {formatDate(blog.published_at || blog.created_at)}</p>
                        <span className={`mt-3 inline-flex rounded-full px-3 py-1 font-label text-xs font-extrabold uppercase tracking-[0.12em] ${blog.published ? "bg-gold text-navy" : "bg-ivory text-navy"}`}>
                          {blog.published ? "Published" : "Draft"}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <button type="button" aria-label="Edit post" onClick={() => startBlog(blog)} className="flex h-11 w-11 items-center justify-center rounded-full border border-gold text-gold"><Edit size={17} /></button>
                        {confirmDelete === blog.id ? (
                          <button type="button" onClick={() => deleteBlog(blog)} className="min-h-11 rounded-full bg-gold px-4 font-label text-xs font-extrabold uppercase text-navy">Sure?</button>
                        ) : (
                          <button type="button" aria-label="Delete post" onClick={() => setConfirmDelete(blog.id)} className="flex h-11 w-11 items-center justify-center rounded-full border border-gold text-gold"><Trash2 size={17} /></button>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <form onSubmit={saveBlog} className="bg-white p-5 shadow-lg">
                <h2 className="font-heading text-3xl font-bold text-navy">{editingBlogId ? "Edit Post" : "New Post"}</h2>
                <AdminInput label="Title" value={blogForm.title} onChange={updateBlogTitle} required />
                <AdminInput label="Slug" value={blogForm.slug} onChange={(value) => setBlogForm((current) => ({ ...current, slug: slugify(value) }))} required />
                <AdminInput label="Category" value={blogForm.category} onChange={(value) => setBlogForm((current) => ({ ...current, category: value }))} />
                <AdminInput label="Priority" type="number" value={blogForm.priority} onChange={(value) => setBlogForm((current) => ({ ...current, priority: value }))} />
                <AdminTextarea label="Excerpt" value={blogForm.excerpt} onChange={(value) => setBlogForm((current) => ({ ...current, excerpt: value }))} required rows={3} />
                <AdminTextarea label="Content" value={blogForm.content} onChange={(value) => setBlogForm((current) => ({ ...current, content: value }))} required rows={9} />
                <label className="mt-5 block">
                  <span className="font-label text-xs font-bold uppercase tracking-[0.12em] text-navy">Cover image</span>
                  <input type="file" accept="image/*" onChange={(event) => uploadCover(event.target.files?.[0])} className="mt-2 w-full text-sm" />
                </label>
                {blogForm.cover_image_url && <img src={blogForm.cover_image_url} alt="Blog cover preview" className="mt-4 h-40 w-full bg-cream object-contain" />}
                <label className="mt-5 flex items-center gap-3 font-semibold text-navy">
                  <input type="checkbox" checked={blogForm.published} onChange={(event) => setBlogForm((current) => ({ ...current, published: event.target.checked }))} />
                  Published
                </label>
                <button disabled={saving} type="submit" className="mt-8 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-gold px-6 font-label text-xs font-extrabold uppercase tracking-[0.12em] text-navy disabled:opacity-60">
                  <Upload size={16} /> {saving ? "Saving..." : "Save post"}
                </button>
              </form>
            </section>
          )}

          {!loading && tab === "announcements" && (
            <section className="mt-8 grid gap-8 lg:grid-cols-[1fr_420px]">
              <div className="bg-white p-5 shadow-lg">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-heading text-3xl font-bold text-navy">Announcements</h2>
                  <button onClick={() => startAnnouncement()} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gold px-4 font-label text-xs font-extrabold uppercase tracking-[0.12em] text-navy">
                    <Plus size={16} /> New
                  </button>
                </div>
                {announcements.length === 0 ? <p className="mt-8 text-sm font-semibold">No announcements yet.</p> : null}
                <div className="mt-6 space-y-4">
                  {announcements.map((announcement) => (
                    <article key={announcement.id} className={`border p-4 ${announcement.id === liveAnnouncementId ? "border-gold bg-ivory" : "border-gold/30"}`}>
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="font-semibold text-navy">{announcement.message.slice(0, 140)}{announcement.message.length > 140 ? "..." : ""}</p>
                          <p className="mt-2 text-sm">Priority {announcement.priority} · {announcement.active ? "Active" : "Inactive"} · {announcement.expires_at ? formatDate(announcement.expires_at) : "No expiry"}</p>
                          {announcement.id === liveAnnouncementId && <span className="mt-3 inline-flex rounded-full bg-gold px-3 py-1 font-label text-xs font-extrabold uppercase tracking-[0.12em] text-navy">Live now</span>}
                        </div>
                        <div className="flex gap-2">
                          <button type="button" aria-label="Edit announcement" onClick={() => startAnnouncement(announcement)} className="flex h-11 w-11 items-center justify-center rounded-full border border-gold text-gold"><Edit size={17} /></button>
                          {confirmDelete === announcement.id ? (
                            <button type="button" onClick={() => deleteAnnouncement(announcement)} className="min-h-11 rounded-full bg-gold px-4 font-label text-xs font-extrabold uppercase text-navy">Sure?</button>
                          ) : (
                            <button type="button" aria-label="Delete announcement" onClick={() => setConfirmDelete(announcement.id)} className="flex h-11 w-11 items-center justify-center rounded-full border border-gold text-gold"><Trash2 size={17} /></button>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <form onSubmit={saveAnnouncement} className="bg-white p-5 shadow-lg">
                <h2 className="font-heading text-3xl font-bold text-navy">{editingAnnouncementId ? "Edit Announcement" : "New Announcement"}</h2>
                <AdminTextarea label="Message" value={announcementForm.message} onChange={(value) => setAnnouncementForm((current) => ({ ...current, message: value }))} required rows={4} />
                <AdminInput label="Link URL" value={announcementForm.link_url} onChange={(value) => setAnnouncementForm((current) => ({ ...current, link_url: value }))} />
                <AdminInput label="Link label" value={announcementForm.link_label} onChange={(value) => setAnnouncementForm((current) => ({ ...current, link_label: value }))} />
                <AdminInput label="Priority" type="number" value={announcementForm.priority} onChange={(value) => setAnnouncementForm((current) => ({ ...current, priority: value }))} />
                <label className="mt-5 block">
                  <span className="font-label text-xs font-bold uppercase tracking-[0.12em] text-navy">Expiry</span>
                  <input type="datetime-local" value={announcementForm.expires_at} onChange={(event) => setAnnouncementForm((current) => ({ ...current, expires_at: event.target.value }))} className="mt-2 min-h-11 w-full border-0 border-b border-gold/60 bg-transparent px-1 py-3 outline-none focus:border-navy" />
                </label>
                <label className="mt-5 flex items-center gap-3 font-semibold text-navy">
                  <input type="checkbox" checked={announcementForm.active} onChange={(event) => setAnnouncementForm((current) => ({ ...current, active: event.target.checked }))} />
                  Active
                </label>
                <button disabled={saving} type="submit" className="mt-8 min-h-11 w-full rounded-full bg-gold px-6 font-label text-xs font-extrabold uppercase tracking-[0.12em] text-navy disabled:opacity-60">
                  {saving ? "Saving..." : "Save announcement"}
                </button>
              </form>
            </section>
          )}

          {!loading && tab === "reviews" && (
            <section className="mt-8 grid gap-8 lg:grid-cols-[1fr_420px]">
              <div className="bg-white p-5 shadow-lg">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-heading text-3xl font-bold text-navy">Reviews</h2>
                  <button onClick={() => startReview()} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gold px-4 font-label text-xs font-extrabold uppercase tracking-[0.12em] text-navy">
                    <Plus size={16} /> New review
                  </button>
                </div>
                {reviews.length === 0 ? <p className="mt-8 text-sm font-semibold">No reviews in Supabase yet. Add or seed the existing reviews.</p> : null}
                <div className="mt-6 space-y-4">
                  {reviews.map((review) => (
                    <article key={review.id} className="border border-gold/30 p-4">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="text-sm italic leading-7 text-navy">{review.text}</p>
                          <p className="mt-3 font-label text-sm font-extrabold uppercase tracking-[0.12em] text-navy">{review.name}</p>
                          <p className="mt-1 text-sm">{review.child} · Rating {review.rating ?? 5} · Priority {review.priority ?? 0} · {review.active ? "Active" : "Inactive"}</p>
                        </div>
                        <div className="flex shrink-0 gap-2">
                          <button type="button" aria-label="Edit review" onClick={() => startReview(review)} className="flex h-11 w-11 items-center justify-center rounded-full border border-gold text-gold"><Edit size={17} /></button>
                          {confirmDelete === review.id ? (
                            <button type="button" onClick={() => deleteReview(review)} className="min-h-11 rounded-full bg-gold px-4 font-label text-xs font-extrabold uppercase text-navy">Sure?</button>
                          ) : (
                            <button type="button" aria-label="Delete review" onClick={() => setConfirmDelete(review.id)} className="flex h-11 w-11 items-center justify-center rounded-full border border-gold text-gold"><Trash2 size={17} /></button>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <form onSubmit={saveReview} className="bg-white p-5 shadow-lg">
                <h2 className="font-heading text-3xl font-bold text-navy">{editingReviewId ? "Edit Review" : "New Review"}</h2>
                <AdminTextarea label="Review text" value={reviewForm.text} onChange={(value) => setReviewForm((current) => ({ ...current, text: value }))} required rows={5} />
                <AdminInput label="Parent name" value={reviewForm.name} onChange={(value) => setReviewForm((current) => ({ ...current, name: value }))} required />
                <AdminInput label="Child detail" value={reviewForm.child} onChange={(value) => setReviewForm((current) => ({ ...current, child: value }))} required />
                <AdminInput label="Rating" type="number" value={reviewForm.rating} onChange={(value) => setReviewForm((current) => ({ ...current, rating: value }))} />
                <AdminInput label="Priority" type="number" value={reviewForm.priority} onChange={(value) => setReviewForm((current) => ({ ...current, priority: value }))} />
                <label className="mt-5 flex items-center gap-3 font-semibold text-navy">
                  <input type="checkbox" checked={reviewForm.active} onChange={(event) => setReviewForm((current) => ({ ...current, active: event.target.checked }))} />
                  Active
                </label>
                <button disabled={saving} type="submit" className="mt-8 min-h-11 w-full rounded-full bg-gold px-6 font-label text-xs font-extrabold uppercase tracking-[0.12em] text-navy disabled:opacity-60">
                  {saving ? "Saving..." : "Save review"}
                </button>
              </form>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}

function AdminInput({ label, value, onChange, type = "text", required = false }) {
  return (
    <label className="mt-5 block">
      <span className="font-label text-xs font-bold uppercase tracking-[0.12em] text-navy">{label}</span>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 min-h-11 w-full border-0 border-b border-gold/60 bg-transparent px-1 py-3 outline-none focus:border-navy"
      />
    </label>
  );
}

function AdminTextarea({ label, value, onChange, required = false, rows = 5 }) {
  return (
    <label className="mt-5 block">
      <span className="font-label text-xs font-bold uppercase tracking-[0.12em] text-navy">{label}</span>
      <textarea
        value={value}
        required={required}
        rows={rows}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full border-0 border-b border-gold/60 bg-transparent px-1 py-3 outline-none focus:border-navy"
      />
    </label>
  );
}
