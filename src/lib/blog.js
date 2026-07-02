export function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function renderPlainMarkdown(content = "") {
  const escapeHtml = (value) =>
    value
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  return content
    .split(/\n{2,}/)
    .map((block) => {
      const clean = escapeHtml(block.trim()).replace(/\n/g, "<br />");
      if (!clean) return "";
      if (clean.startsWith("### ")) return `<h3>${clean.slice(4)}</h3>`;
      if (clean.startsWith("## ")) return `<h2>${clean.slice(3)}</h2>`;
      if (clean.startsWith("# ")) return `<h2>${clean.slice(2)}</h2>`;
      return `<p>${clean}</p>`;
    })
    .filter(Boolean)
    .join("");
}

export function storagePathFromPublicUrl(url) {
  if (!url) return "";
  const marker = "/blog-images/";
  const index = url.indexOf(marker);
  if (index === -1) return "";
  return decodeURIComponent(url.slice(index + marker.length).split("?")[0]);
}
