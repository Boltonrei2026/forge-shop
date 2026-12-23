// Gives each book page its own link preview (title, description, cover image) when the link is shared.
// The page itself is unchanged: this only rewrites the tags in <head> on the way out.
import catalog from "../../js/products.js";

const BOOKS = catalog.BOOKS || [];
const attr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export async function onRequestGet(context) {
  const res = await context.next();
  try {
    const m = new URL(context.request.url).pathname.match(/^\/book\/([^\/]+)\/?$/);
    const book = m && BOOKS.find((b) => b.id === decodeURIComponent(m[1]));
    if (!book || !(res.headers.get("Content-Type") || "").includes("text/html")) return res;

    const origin = (context.env.SITE_URL || new URL(context.request.url).origin).replace(/\/$/, "");
    const title = book.name + (book.format ? " | " + book.format : "") + " | Forge Learning Academy";
    const desc = book.teaser || (book.description || [])[0] || "";
    const image = new URL(book.cover, origin + "/").href;
    const url = origin + "/book/" + book.id;
    const set = (value) => ({ element(e) { e.setAttribute("content", value); } });

    return new HTMLRewriter()
      .on("title", { element(e) { e.setInnerContent(title); } })
      .on('meta[name="description"]', set(desc))
      .on('meta[property="og:title"]', set(title))
      .on('meta[property="og:description"]', set(desc))
      .on('meta[property="og:image"]', set(image))
      .on("head", { element(e) {
        e.append(
          '<meta property="og:type" content="book">' +
          '<meta property="og:url" content="' + attr(url) + '">' +
          '<meta property="og:image:alt" content="' + attr(book.coverAlt || book.name) + '">' +
          '<meta name="twitter:card" content="summary_large_image">' +
          '<link rel="canonical" href="' + attr(url) + '">', { html: true });
      } })
      .transform(res);
  } catch (e) {
    return res;
  }
}
