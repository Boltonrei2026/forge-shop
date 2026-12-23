// Adds the Forged for More book page to the Forge Shop.
// Run ONCE from the repo root (C:\Users\Bolto\forge-shop):
//     node tools/add-book-page.js
// It checks everything first and writes nothing unless every check passes.
// Running it a second time is safe: it sees the page is already there and stops.
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = process.cwd();
const F = {
  products: "js/products.js",
  store: "js/store.js",
  css: "css/store.css",
  index: "index.html"
};
const IMAGES = [
  "images/books/forged-for-more/cover.webp",
  "images/books/forged-for-more/cover-640.webp",
  "images/books/forged-for-more/inside-1.webp",
  "images/books/forged-for-more/inside-1-1000.webp",
  "images/books/forged-for-more/inside-2.webp",
  "images/books/forged-for-more/inside-2-1000.webp",
  "images/books/forged-for-more/inside-3.webp",
  "images/books/forged-for-more/inside-3-1000.webp"
];

const problems = [];
const fail = (msg) => { console.error("\nSTOPPED. Nothing was changed.\n" + msg + "\n"); process.exit(1); };

/* ---------- Gate 1: right folder, files present ---------- */
for (const f of Object.values(F)) if (!fs.existsSync(path.join(ROOT, f))) problems.push("Missing file: " + f);
if (problems.length) fail(problems.join("\n") + "\nRun this from the forge-shop folder:  cd C:\\Users\\Bolto\\forge-shop");

/* ---------- Gate 2: images unzipped into place ---------- */
for (const f of IMAGES) if (!fs.existsSync(path.join(ROOT, f))) problems.push("Missing image: " + f);
if (problems.length) fail(problems.join("\n") + "\nUnzip the images folder from the zip into forge-shop first.");

/* ---------- Read files, remembering BOM and line endings ---------- */
function load(rel) {
  let raw = fs.readFileSync(path.join(ROOT, rel), "utf8");
  const bom = raw.charCodeAt(0) === 0xFEFF;
  if (bom) raw = raw.slice(1);
  const crlf = raw.indexOf("\r\n") !== -1;
  return { rel, bom, crlf, text: raw.replace(/\r\n/g, "\n") };
}
function serialize(file) {
  let out = file.crlf ? file.text.replace(/\n/g, "\r\n") : file.text;
  return (file.bom ? "\uFEFF" : "") + out;
}
const files = { products: load(F.products), store: load(F.store), css: load(F.css), index: load(F.index) };

/* ---------- Gate 3: not already applied ---------- */
if (/\bvar BOOKS\b/.test(files.products.text) || files.store.text.indexOf("function bookPage(") !== -1 || files.css.text.indexOf(".fm-book__stage") !== -1) {
  console.log("The book page is already in this shop. Nothing to do.");
  process.exit(0);
}

/* ---------- Edit helpers: every anchor must appear exactly once ---------- */
function count(hay, needle) { let n = 0, i = 0; while ((i = hay.indexOf(needle, i)) !== -1) { n++; i += needle.length; } return n; }
const edits = [];
function plan(key, label, anchor, build) {
  const n = count(files[key].text, anchor);
  if (n !== 1) { problems.push(files[key].rel + ": expected to find 1 spot for \"" + label + "\" but found " + n + "."); return; }
  edits.push({ key, anchor, build });
}
const before = (add) => (a) => add + a;
const after = (add) => (a) => a + add;
const swap = (rep) => () => rep;

/* =====================================================================
   js/products.js
   ===================================================================== */
const BOOKS_BLOCK = String.raw`/* BOOKS: sold through Lulu (our book printer), outside the shirt cart.
   TO TURN ON BUYING, fill in "buy" below:
     luluLink:  the Lulu "direct checkout link"  (shows a gold Buy button in the shop's own style)
     luluEmbed: the Lulu embed code, on one line, wrapped in single quotes  (shows Lulu's own button instead)
   While both are "", the page shows "Coming soon" where the button goes. */
var BOOKS = [
  {
    id: "forged-for-more",
    name: "Forged for More",
    byline: "Written by Carlos Bolton",
    format: "Hardcover picture book",
    price: 24.99,
    tagline: "There is more in you than you can see.",
    teaser: "A scrap of iron at the bottom of the pile. A Blacksmith who reaches down. And one sentence your family will keep saying.",
    description: [
      "Rusty is a bent, brown scrap of iron at the bottom of the pile. Nobody picks from the bottom of the pile.",
      "Then a Blacksmith reaches down. Through fire, hammer, and water, Rusty finds out what he was made for, and who he was made to help."
    ],
    details: [
      "Hardcover, 8.5 x 8.5 inches",
      "34 full-color pages",
      "Five Talk About It questions for after the last page",
      "A note for grown-ups",
      "ISBN 978-0-557-38105-0"
    ],
    cover: "images/books/forged-for-more/cover.webp",
    coverSmall: "images/books/forged-for-more/cover-640.webp",
    coverAlt: "Book cover of Forged for More. A small piece of glowing iron with a smiling face stands on an anvil, and its shadow on the wall is shaped like a key.",
    spreads: [
      { src: "images/books/forged-for-more/inside-1.webp", small: "images/books/forged-for-more/inside-1-1000.webp",
        alt: "Pages 4 and 5. Rusty, a bent scrap of iron, watches a wagon of shiny new things roll past the scrap pile." },
      { src: "images/books/forged-for-more/inside-2.webp", small: "images/books/forged-for-more/inside-2-1000.webp",
        alt: "Pages 6 and 7. A big, warm hand lifts Rusty out of the pile. The Blacksmith says, There is more in you than you can see." },
      { src: "images/books/forged-for-more/inside-3.webp", small: "images/books/forged-for-more/inside-3-1000.webp",
        alt: "Pages 10 and 11. Rusty shakes in the Blacksmith's hands in front of the fire, then begins to glow." }
    ],
    talk: {
      title: "Talk about it",
      intro: "The book ends with five questions to ask after you close it. Here are two.",
      questions: [
        "How did Rusty feel at the bottom of the pile? Have you ever felt that way?",
        "What is something hard you are learning right now? What might it be getting you ready for?"
      ]
    },
    grownUps: {
      title: "For grown-ups",
      text: [
        "Every child meets a hot fire sooner or later. A subject that will not click. A move. A season of feeling overlooked.",
        "This book gives your family one sentence for those days. Say it at the kitchen table. Say it over the math page. Keep saying it until your child says it back."
      ]
    },
    wearIt: ["forged-for-more"],     // shirt ids shown under the book
    buy: {
      luluLink: "",                  // >>> PASTE: Lulu direct checkout link
      luluEmbed: "",                 // >>> or PASTE: Lulu embed code (single quotes, one line)
      label: "Buy the hardcover"
    }
  }
];

`;
plan("products", "the CHECKOUT HOOK comment", "/* CHECKOUT HOOK", before(BOOKS_BLOCK));
plan("products", "the module.exports line",
  "module.exports = { SITE: SITE, COLORS: COLORS, PRODUCTS: PRODUCTS, TRACKS: TRACKS, SHIPPING: SHIPPING };",
  swap("module.exports = { SITE: SITE, COLORS: COLORS, PRODUCTS: PRODUCTS, TRACKS: TRACKS, SHIPPING: SHIPPING, BOOKS: BOOKS };"));

/* =====================================================================
   js/store.js
   ===================================================================== */
// 1. helpers
plan("store", "the productUrl helper",
  String.raw`  var productUrl = function (p, color) { return "/product/" + p.id + (color ? "?color=" + encodeURIComponent(color) : ""); };` + "\n",
  after(String.raw`  // Books are sold through Lulu, outside the shirt cart (see BOOKS in products.js)
  var BOOK_LIST = typeof BOOKS !== "undefined" && Array.isArray(BOOKS) ? BOOKS : [];
  var bookById = function (id) { return BOOK_LIST.find(function (b) { return b.id === id; }); };
  var bookUrl = function (b) { return "/book/" + b.id; };
  var bookReady = function (b) { return !!(b.buy && (b.buy.luluLink || b.buy.luluEmbed)); };
`));

// 2. "Books" link in the shop bar
plan("store", "the shop bar links",
  String.raw`          esc(SITE.collections[k].label) + "</a>";
      }).join("");`,
  swap(String.raw`          esc(SITE.collections[k].label) + "</a>";
      }).join("") +
      (BOOK_LIST.length ? '<a href="/books" data-link' + (active === "books" ? ' aria-current="page"' : "") + ">Books</a>" : "");`));

// 3. routes
plan("store", "the /help route",
  String.raw`    else if (path === "/help") { renderSubnav(""); helpPage(); }`,
  before(String.raw`    else if (path === "/books" && BOOK_LIST.length) {
      renderSubnav("books");
      if (BOOK_LIST.length === 1) { history.replaceState(null, "", bookUrl(BOOK_LIST[0])); bookPage(BOOK_LIST[0]); }
      else booksPage();
    }
    else if ((m = path.match(/^\/book\/([^\/]+)$/)) && bookById(decodeURIComponent(m[1]))) { renderSubnav("books"); bookPage(bookById(decodeURIComponent(m[1]))); }
`));

// 4. book band on the home page
plan("store", "the first home statement",
  String.raw`      (SITE.statements && SITE.statements[0] ? '<section class="fm-statement"><div class="fm-wrap"><p class="fm-display">' + esc(SITE.statements[0]) + "</p></div></section>" : "") +`,
  before(String.raw`      bookBandHTML() +
`));

// 5. search finds books too
plan("store", "the search page title", String.raw`    setTitle("Search");`,
  before(String.raw`    var books = !words.length ? [] : BOOK_LIST.filter(function (b) {
      var hay = [b.name, b.byline, b.format, b.tagline, "book books"].concat(b.description || []).join(" ").toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) !== -1; });
    });
`));
plan("store", "the search results grid",
  String.raw`      (list.length ? gridHTML(list) : '<div class="fm-note"><p>' + (q.trim() ? "Nothing matches that search." : "Type what you're looking for above.") +`,
  swap(String.raw`      (list.length || books.length ? '<div class="fm-grid">' + books.map(bookCardHTML).join("") + list.map(cardHTML).join("") + "</div>" : '<div class="fm-note"><p>' + (q.trim() ? "Nothing matches that search." : "Type what you're looking for above.") +`));

// 6. help page section
plan("store", "the Sizing help section", String.raw`      sec("Sizing", [`,
  before(String.raw`      (BOOK_LIST.length ? sec("Books", [
        "Our books are printed to order by Lulu, our book printer.",
        "Books have their own checkout. The buy button on a book's page opens a secure checkout run by Lulu, separate from the apparel cart.",
        "Shipping for a book is calculated at that checkout. The free shipping offer on apparel does not apply to books.",
        "Books and shirts are made in different places, so they arrive in separate packages.",
        "If your book arrives damaged or misprinted, email us within 30 days of delivery with the email you ordered with and clear photos, and we'll get it replaced."
      ]) : "") +
`));

// 7. the pages themselves
plan("store", "the Search section header", String.raw`  /* ---------- Search ---------- */`,
  before(String.raw`  /* ---------- Books (sold through Lulu, outside the shirt cart) ---------- */
  function bookCardHTML(b) {
    return '<article class="fm-card fm-card--book"><a class="fm-card__media" href="' + bookUrl(b) + '" data-link aria-label="' + esc(b.name) + '">' +
      '<img src="' + esc(b.coverSmall || b.cover) + '" alt="" loading="lazy" decoding="async"></a>' +
      '<div class="fm-card__meta"><h3 class="fm-card__name"><a href="' + bookUrl(b) + '" data-link>' + esc(b.name) + "</a></h3>" +
      '<span class="fm-card__price">' + money(b.price) + "</span></div>" +
      '<p class="fm-card__format">' + esc(b.format || "Book") + "</p></article>";
  }
  function bookBandHTML() {
    var b = BOOK_LIST[0]; if (!b) return "";
    return '<section class="fm-bookband" aria-labelledby="fm-bookband-title"><div class="fm-wrap fm-bookband__inner">' +
      '<a class="fm-bookband__cover" href="' + bookUrl(b) + '" data-link tabindex="-1" aria-hidden="true">' +
        '<img src="' + esc(b.coverSmall || b.cover) + '" alt="" loading="lazy" decoding="async"></a>' +
      '<div class="fm-bookband__copy"><p class="fm-kicker">' + (bookReady(b) ? "New from Forge" : "Coming soon") + "</p>" +
        '<h2 class="fm-section-title fm-display" id="fm-bookband-title">' + esc(b.name) + "</h2>" +
        (b.format ? '<p class="fm-bookband__format">' + esc(b.format) + "</p>" : "") +
        (b.teaser ? '<p class="fm-bookband__text">' + esc(b.teaser) + "</p>" : "") +
        '<a class="fm-btn fm-btn--gold" href="' + bookUrl(b) + '" data-link>See the book</a></div></div></section>';
  }
  function booksPage() {
    setTitle("Books");
    view.innerHTML = '<div class="fm-page"><div class="fm-wrap">' + crumbs([["Shop", "/"], ["Books", "/books"]]) +
      '<div class="fm-page__head"><div><h1 class="fm-page__title fm-display">Books</h1>' +
      '<p class="fm-page__intro">Stories from Forge Learning Academy.</p></div></div>' +
      '<div class="fm-grid">' + BOOK_LIST.map(bookCardHTML).join("") + "</div></div></div>";
  }
  // Lulu's embed code includes a script tag. Scripts set with innerHTML don't run, so each one is added by hand, once.
  var embedScripts = {};
  function mountEmbed(box, code) {
    var tmp = document.createElement("div"); tmp.innerHTML = code;
    $$("script", tmp).forEach(function (old) {
      var src = old.getAttribute("src");
      old.parentNode.removeChild(old);
      if (src && embedScripts[src]) return;
      var s = document.createElement("script");
      Array.prototype.forEach.call(old.attributes, function (a) { s.setAttribute(a.name, a.value); });
      if (src) embedScripts[src] = true; else s.text = old.text;
      document.head.appendChild(s);
    });
    box.innerHTML = "";
    while (tmp.firstChild) box.appendChild(tmp.firstChild);
  }
  function bookPage(b) {
    var ready = bookReady(b), buy = b.buy || {}, label = buy.label || "Buy the book";
    var wear = (b.wearIt || []).map(byId).filter(Boolean);
    setTitle(b.name + (b.format ? ", " + b.format.toLowerCase() : ""));
    var mainBuy = !ready ? '<button type="button" class="fm-btn fm-btn--gold fm-btn--block" disabled>Coming soon</button>'
      : buy.luluEmbed ? '<div class="fm-book__embed" data-book-embed></div>'
      : '<a class="fm-btn fm-btn--gold fm-btn--block" href="' + esc(buy.luluLink) + '">' + esc(label) + "</a>";
    var endBuy = !ready ? ""
      : buy.luluLink ? '<a class="fm-btn fm-btn--gold" href="' + esc(buy.luluLink) + '">' + esc(label) + "</a>"
      : '<a class="fm-btn fm-btn--gold" href="#fm-book-buy" data-book-jump>' + esc(label) + "</a>";
    var note = ready
      ? "Checkout opens with Lulu, our book printer. Printed to order. Shipping is calculated at checkout, and books ship separately from apparel."
      : "This book is not on sale yet. Check back soon.";
    view.innerHTML = '<div class="fm-page fm-book"><div class="fm-wrap">' +
      crumbs([["Shop", "/"]].concat(BOOK_LIST.length > 1 ? [["Books", "/books"]] : [], [[b.name, bookUrl(b)]])) +
      '<div class="fm-pdp"><div class="fm-pdp__media"><div class="fm-book__stage">' +
        '<img src="' + esc(b.cover) + '" alt="' + esc(b.coverAlt || b.name + " cover") + '" width="1400" height="1400" fetchpriority="high" decoding="async"></div></div>' +
      '<div class="fm-pdp__info">' + (b.format ? '<p class="fm-kicker">' + esc(b.format) + "</p>" : "") +
        '<h1 class="fm-pdp__name fm-book__name">' + esc(b.name) + "</h1>" +
        (b.byline ? '<p class="fm-book__byline">' + esc(b.byline) + "</p>" : "") +
        '<p class="fm-pdp__price">' + money(b.price) + "</p>" +
        (b.description || []).map(function (t) { return '<p class="fm-pdp__desc">' + esc(t) + "</p>"; }).join("") +
        '<div class="fm-pdp__buy" id="fm-book-buy">' + mainBuy + '<p class="fm-pdp__ship">' + note + ' <a href="/help" data-link>Shipping &amp; returns</a></p></div>' +
        ((b.details || []).length ? '<ul class="fm-book__details">' + b.details.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>" : "") +
      "</div></div></div>" +
      ((b.spreads || []).length ? '<section class="fm-book__sec" aria-labelledby="fm-book-inside"><div class="fm-wrap">' +
        '<h2 class="fm-section-title fm-display" id="fm-book-inside">Look inside</h2><div class="fm-book__spreads">' + b.spreads.map(function (s) {
          return '<figure class="fm-book__spread"><img src="' + esc(s.src) + '"' + (s.small ? ' srcset="' + esc(s.small) + " 1000w, " + esc(s.src) + ' 2000w" sizes="(max-width:1280px) 100vw, 1184px"' : "") +
            ' alt="' + esc(s.alt || "") + '" width="2000" height="1000" loading="lazy" decoding="async"></figure>';
        }).join("") + "</div></div></section>" : "") +
      (b.talk || b.grownUps ? '<section class="fm-book__band"><div class="fm-wrap fm-book__notes">' +
        (b.talk ? '<div><h2 class="fm-section-title fm-display">' + esc(b.talk.title) + "</h2>" + (b.talk.intro ? '<p class="fm-book__lead">' + esc(b.talk.intro) + "</p>" : "") +
          '<ol class="fm-book__questions">' + (b.talk.questions || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ol></div>" : "") +
        (b.grownUps ? '<div><h2 class="fm-section-title fm-display">' + esc(b.grownUps.title) + "</h2>" +
          (b.grownUps.text || []).map(function (t) { return '<p class="fm-book__lead">' + esc(t) + "</p>"; }).join("") + "</div>" : "") +
        "</div></section>" : "") +
      (b.tagline ? '<section class="fm-statement fm-book__statement"><div class="fm-wrap"><p class="fm-display">' + esc(b.tagline) + "</p>" + endBuy + "</div></section>" : "") +
      (wear.length ? '<section class="fm-book__wear" aria-labelledby="fm-book-wear"><div class="fm-wrap"><h2 class="fm-section-title fm-display" id="fm-book-wear">Wear the message</h2>' +
        gridHTML(wear) + "</div></section>" : "") +
      "</div>";
    var box = $("[data-book-embed]", view);
    if (box) mountEmbed(box, buy.luluEmbed);
    var jump = $("[data-book-jump]", view);
    if (jump) jump.addEventListener("click", function (e) {
      e.preventDefault(); $("#fm-book-buy").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    });
  }

`));

/* =====================================================================
   css/store.css  (appended)
   ===================================================================== */
const CSS_BLOCK = String.raw`
/* ---------- Books ---------- */
#forge-merch .fm-card__format{margin-top:8px;font-size:13px;font-weight:600;color:var(--fm-dim)}
#forge-merch .fm-card--book .fm-card__media{background:var(--fm-blue)}
#forge-merch .fm-card--book .fm-card__media img{inset:12%;width:76%;height:76%;box-shadow:0 14px 34px rgba(0,0,0,.5)}

#forge-merch .fm-bookband{padding:clamp(64px,8vw,112px) 0 0}
#forge-merch .fm-bookband__inner{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(28px,5vw,80px);align-items:center}
#forge-merch .fm-bookband__cover{display:block;background:var(--fm-blue);padding:clamp(20px,4vw,56px)}
#forge-merch .fm-bookband__cover img{width:100%;height:auto;aspect-ratio:1/1;box-shadow:0 20px 50px rgba(0,0,0,.55);transition:transform .5s ease}
#forge-merch .fm-bookband__cover:hover img{transform:scale(1.02)}
#forge-merch .fm-bookband__copy .fm-section-title{margin-top:14px;font-size:var(--fm-t-page)}
#forge-merch .fm-bookband__format{margin-top:12px;font-size:15px;font-weight:600;color:var(--fm-dim)}
#forge-merch .fm-bookband__text{margin-top:16px;max-width:40ch;font-size:clamp(17px,1.5vw,20px);color:rgba(255,255,255,.78)}
#forge-merch .fm-bookband__copy .fm-btn{margin-top:26px}

#forge-merch .fm-book{padding-bottom:0}
#forge-merch .fm-book__stage{aspect-ratio:1/1;background:var(--fm-blue);display:flex;align-items:center;justify-content:center;padding:clamp(20px,5vw,64px)}
#forge-merch .fm-book__stage img{width:100%;height:auto;aspect-ratio:1/1;box-shadow:0 24px 60px rgba(0,0,0,.55)}
#forge-merch .fm-book__name{margin-top:12px}
#forge-merch .fm-book__byline{margin-top:10px;font-size:15px;font-weight:600;color:var(--fm-dim)}
#forge-merch .fm-book .fm-pdp__price + .fm-pdp__desc{margin-top:20px}
#forge-merch .fm-book .fm-pdp__desc + .fm-pdp__desc{margin-top:12px}
#forge-merch .fm-book__embed{min-height:50px}
#forge-merch .fm-book__details{margin-top:28px;padding-top:20px;border-top:1px solid var(--fm-rule)}
#forge-merch .fm-book__details li{position:relative;padding-left:18px;margin:8px 0;font-size:15px;color:var(--fm-dim)}
#forge-merch .fm-book__details li::before{content:"";position:absolute;left:0;top:.62em;width:6px;height:6px;background:var(--fm-gold)}

#forge-merch .fm-book__sec{margin-top:clamp(72px,9vw,120px)}
#forge-merch .fm-book__sec .fm-section-title{margin-bottom:clamp(20px,3vw,32px)}
#forge-merch .fm-book__spreads{display:grid;gap:clamp(16px,2.4vw,32px)}
#forge-merch .fm-book__spread{position:relative;margin:0;aspect-ratio:2/1;background:var(--fm-blue);overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.45)}
#forge-merch .fm-book__spread img{width:100%;height:100%;object-fit:cover}
#forge-merch .fm-book__spread::after{content:"";position:absolute;top:0;bottom:0;left:50%;width:7%;transform:translateX(-50%);pointer-events:none;
  background:linear-gradient(90deg,rgba(0,0,0,0),rgba(0,0,0,.16) 46%,rgba(0,0,0,.26) 50%,rgba(0,0,0,.16) 54%,rgba(0,0,0,0))}

#forge-merch .fm-book__band{margin-top:clamp(72px,9vw,120px);background:var(--fm-blue);padding:clamp(56px,7vw,96px) 0}
#forge-merch .fm-book__notes{display:grid;grid-template-columns:1fr 1fr;gap:clamp(40px,6vw,96px);align-items:start}
#forge-merch .fm-book__lead{margin-top:16px;max-width:46ch;font-size:clamp(17px,1.4vw,19px);color:rgba(255,255,255,.8)}
#forge-merch .fm-book__questions{list-style:none;margin:22px 0 0;padding:0;counter-reset:fmq}
#forge-merch .fm-book__questions li{position:relative;counter-increment:fmq;padding-left:44px;margin:16px 0;max-width:44ch;font-size:clamp(17px,1.4vw,19px);font-weight:600}
#forge-merch .fm-book__questions li::before{content:counter(fmq);position:absolute;left:0;top:-.12em;font-family:var(--fm-display);font-weight:900;font-size:34px;line-height:1;color:var(--fm-gold)}
#forge-merch .fm-book__statement p{max-width:16ch}
#forge-merch .fm-book__statement .fm-btn{margin-top:clamp(28px,4vw,44px)}
#forge-merch .fm-book__wear{padding-bottom:clamp(72px,9vw,120px)}
#forge-merch .fm-book__wear .fm-section-title{margin-bottom:clamp(20px,3vw,32px)}
@media (max-width:980px){
  #forge-merch .fm-bookband__inner{grid-template-columns:1fr}
  #forge-merch .fm-bookband__cover{max-width:440px}
  #forge-merch .fm-book__notes{grid-template-columns:1fr}
}
`;

/* =====================================================================
   index.html  (the search box now covers books too)
   ===================================================================== */
plan("index", "the search label", '<label for="fm-search-input" class="fm-sr">Search apparel</label>',
  swap('<label for="fm-search-input" class="fm-sr">Search the shop</label>'));
plan("index", "the search placeholder", 'placeholder="Search apparel"', swap('placeholder="Search the shop"'));

/* ---------- Gate 4: every spot found exactly once ---------- */
if (problems.length) fail(problems.join("\n") +
  "\nThese files look different from the version this patch was written for.\nSend this message back and the patch will be adjusted.");

/* ---------- Apply in memory ---------- */
const productsBefore = (() => { try { return require(path.join(ROOT, F.products)).PRODUCTS.length; } catch (e) { return null; } })();
for (const e of edits) files[e.key].text = files[e.key].text.replace(e.anchor, () => e.build(e.anchor));
files.css.text = files.css.text.replace(/\n*$/, "\n") + CSS_BLOCK;

/* ---------- Gate 5: the edited files still parse, and the data is right ---------- */
try { new vm.Script(files.store.text, { filename: F.store }); } catch (e) { fail("js/store.js would not parse after the edit: " + e.message); }
let data;
try {
  const mod = { exports: {} };
  new vm.Script("(function (module) {" + files.products.text + "\n})", { filename: F.products }).runInThisContext()(mod);
  data = mod.exports;
} catch (e) { fail("js/products.js would not parse after the edit: " + e.message); }
if (!Array.isArray(data.BOOKS) || data.BOOKS.length !== 1) fail("BOOKS did not come through in js/products.js.");
if (productsBefore !== null && data.PRODUCTS.length !== productsBefore) fail("The shirt list changed size. It must not.");
const b = data.BOOKS[0];
const used = [b.cover, b.coverSmall].concat(b.spreads.map((s) => s.src), b.spreads.map((s) => s.small));
for (const u of used) if (!fs.existsSync(path.join(ROOT, u))) problems.push("Book image not found: " + u);
for (const id of b.wearIt) if (!data.PRODUCTS.some((p) => p.id === id)) problems.push("wearIt points at a shirt that isn't in the shop: " + id);
const opens = (files.css.text.match(/{/g) || []).length, closes = (files.css.text.match(/}/g) || []).length;
if (opens !== closes) problems.push("css/store.css braces don't balance after the edit (" + opens + " vs " + closes + ").");
if (problems.length) fail(problems.join("\n"));

/* ---------- Write ---------- */
for (const f of Object.values(files)) fs.writeFileSync(path.join(ROOT, f.rel), serialize(f));

console.log([
  "",
  "DONE. The book page is in the shop.",
  "  js/products.js   BOOKS added (" + data.PRODUCTS.length + " shirts untouched)",
  "  js/store.js      book page, /books and /book/forged-for-more routes, home band, search, help",
  "  css/store.css    book styles appended",
  "  index.html       search box label",
  "",
  "The buy button slot is empty, so the page shows \"Coming soon\".",
  "Preview it, then push:",
  "  git add .",
  "  git commit -m \"Add Forged for More book page\"",
  "  git push",
  ""
].join("\n"));
