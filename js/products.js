/* ------------------------------------------------------------------
   SITE SETTINGS
   Image paths are relative to this site (e.g. "images/products/..."). Any "" is an empty slot: put a
   path or URL between the quotes. Empty slots show a quiet labeled placeholder.
   ------------------------------------------------------------------ */
var SITE = {
  showHeader: true,             // false if your GHL page already has a header (a floating cart button appears instead)

  logoUrl: "",                  // >>> ADD: put your logo at images/brand/logo.png and set this to "images/brand/logo.png"
  logoAlt: "Forge Learning Academy",

  heroImage: "images/hero/family-sunset.webp",
  heroImageSmall: "images/hero/family-sunset-768.webp",   // lighter version for phones (optional)
  heroImageIsProduct: false,    // true only when the hero is a shirt mockup on white
  heroImageAlt: "A family sitting on a rock ledge at sunset, wearing Forge Learning Academy shirts",

  tryForgeUrl: "https://my.forgelearningacademy.com/try",             // >>> PASTE: your free-trial link

  nav: [                        // >>> PASTE: your real page URLs
    { label: "Home",       url: "/", current: true },
    { label: "Curriculum", url: "https://forgelearningacademy.com" },
    { label: "Free Trial", url: "https://my.forgelearningacademy.com/onboarding-role" },
    { label: "Help",       url: "/help" }
  ],

  /* Collections, in page order. A collection gets its own section as soon
     as at least one product lists it in `categories`. Until then it shows
     dimmed in the "Shop the collection" bar. `banner` is optional. */
  collections: {
    men:   { label: "Men",   title: "Men's collection",   intro: "Built for the ones who lead at home.", banner: "" },
    women: { label: "Women", title: "Women's collection", intro: "For the women building something that lasts.", banner: "" },
    boys:  { label: "Boys",  title: "Boys' collection",   intro: "Made for the boys learning to lead.", banner: "" },
    girls: { label: "Girls", title: "Girls' collection",  intro: "For the girls growing kinder, braver, smarter, and stronger.", banner: "" }
  },

  /* Large editorial lines placed after each collection, in order. */
  statements: ["A brighter generation.", "Forged for more.", "Built with purpose."],

  checkoutUrl: "",              // leave "" until checkout is connected (see guide)
  currency: "USD",
  storageKey: "forge-merch-cart-v1"
};

/* Design filter shown next to the collection links. */
var TRACKS = [
  { id: "all",     label: "All" },
  { id: "faith",   label: "Faith" },
  { id: "secular", label: "Secular" }
];

/* COLOR LIBRARY: add a color once here, then use its key in any product. */
var COLORS = {
  navy:  { label: "Navy",  hex: "#4A5771" },
  red:   { label: "Red",   hex: "#A54A4A" },
  black: { label: "Black", hex: "#4A4A4A" },
  bright_red: { label: "Red",          hex: "#D42343" },
  pink:       { label: "Pink",         hex: "#F4D1D4" },
  forest:     { label: "Forest Green", hex: "#23443D" },
  olive:      { label: "Olive",        hex: "#6C7856" },
  cream:      { label: "Cream",        hex: "#F4E9CF" },
  slate:      { label: "Slate",        hex: "#575F5C" },
  heather:    { label: "Heather Gray", hex: "#C7C8C6" },
  charcoal:   { label: "Charcoal",     hex: "#5B5B5B" },
  light_blue: { label: "Light Blue",   hex: "#C2D4E3" },
  natural:    { label: "Natural",      hex: "#F8ECDC" },
  sport_grey: { label: "Sport Grey",   hex: "#CECECE" },
  white:      { label: "White",        hex: "#FFFFFF" },
  royal:      { label: "Royal",        hex: "#386CC2" },
  azalea:     { label: "Azalea",       hex: "#F28BAC" },
  light_pink: { label: "Light Pink",   hex: "#F2BEC2" },
  gold:       { label: "Gold",         hex: "#F29F30" },
  sage:       { label: "Sage", hex: "#9A967E" },
  brown:      { label: "Brown", hex: "#726655" }
};

/* PRODUCTS: one entry = one product. Each color has its own front + back image.
   categories: which collection(s) it appears in (men/women/boys/girls)
   plus its design track (faith or secular). */
var PRODUCTS = [
  {
    id: "forged-for-more",
    name: "Forged For More",
    price: 35,
    categories: ["men", "secular"],
    description: "Vertical FORGED down the front. FORGED FOR MORE across the back with Forge branding and A BRIGHTER GENERATION.",
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: {
      black: { front: "images/products/forged-for-more/black-front.webp?v=2", back: "images/products/forged-for-more/black-back.webp?v=2" },
      navy:  { front: "images/products/forged-for-more/navy-front.webp?v=2", back: "images/products/forged-for-more/navy-back.webp?v=2" },
      red:   { front: "images/products/forged-for-more/red-front.webp?v=2", back: "images/products/forged-for-more/red-back.webp?v=2" }
    }
  },
  {
    id: "as-iron-sharpens-iron",
    name: "As Iron Sharpens Iron",
    price: 35,
    categories: ["men", "faith"],
    description: "White cross with PROVERBS 27:17 on the front. The full verse on the back.",
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: {
      black: { front: "images/products/as-iron-sharpens-iron/black-front.webp", back: "images/products/as-iron-sharpens-iron/black-back.webp" },
      navy:  { front: "images/products/as-iron-sharpens-iron/navy-front.webp", back: "images/products/as-iron-sharpens-iron/navy-back.webp" },
      red:   { front: "images/products/as-iron-sharpens-iron/red-front.webp", back: "images/products/as-iron-sharpens-iron/red-back.webp" }
    }
  },
  {
    id: "find-your-one-more",
    preview: "back",                           // opens on the back view
    name: "Find Your One More",
    price: 35,
    categories: ["men", "faith"],
    description: "Crown of thorns cross on the front. FIND YOUR ONE MORE and MAKE HEAVEN CROWDED with three crosses at sunrise on the back.",
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: {
      black: { front: "images/products/find-your-one-more/black-front.webp?v=2", back: "images/products/find-your-one-more/black-back.webp" },
      brown: { front: "images/products/find-your-one-more/brown-front.webp?v=2", back: "images/products/find-your-one-more/brown-back.webp" },
      sage:  { front: "images/products/find-your-one-more/sage-front.webp?v=2", back: "images/products/find-your-one-more/sage-back.webp" }
    }
  },
  {
    id: "forged-in-the-fire",
    preview: "back",                           // opens on the back view
    name: "Forged in the Fire",
    price: 35,
    categories: ["men", "faith"],
    description: "Crown of thorns cross on the front. FORGED IN THE FIRE with DANIEL 3:16-27 on the back.",
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: {
      black:    { front: "images/products/forged-in-the-fire/black-front.webp", back: "images/products/forged-in-the-fire/black-back.webp" },
      charcoal: { front: "images/products/forged-in-the-fire/charcoal-front.webp", back: "images/products/forged-in-the-fire/charcoal-back.webp" }
    }
  },
  {
    id: "mama-builds-brighter-tomorrows",
    name: "Mama Builds Brighter Tomorrows",
    price: 35,                                  // CONFIRM PRICE
    categories: ["women", "faith"],
    description: "MAMA BUILDS BRIGHTER TOMORROWS with a heart on the front. FAITH FAMILY FREEDOM on the back.",
    sizes: ["S", "M", "L", "XL", "2XL"],        // CONFIRM SIZES
    colors: {
      bright_red: { front: "images/products/mama-builds-brighter-tomorrows/bright_red-front.webp", back: "images/products/mama-builds-brighter-tomorrows/bright_red-back.webp" },
      pink:       { front: "images/products/mama-builds-brighter-tomorrows/pink-front.webp", back: "images/products/mama-builds-brighter-tomorrows/pink-back.webp" },
      cream:      { front: "images/products/mama-builds-brighter-tomorrows/cream-front.webp", back: "images/products/mama-builds-brighter-tomorrows/cream-back.webp" },
      black:      { front: "images/products/mama-builds-brighter-tomorrows/black-front.webp", back: "images/products/mama-builds-brighter-tomorrows/black-back.webp" },
      navy:       { front: "images/products/mama-builds-brighter-tomorrows/navy-front.webp", back: "images/products/mama-builds-brighter-tomorrows/navy-back.webp" },
      charcoal:   { front: "images/products/mama-builds-brighter-tomorrows/charcoal-front.webp", back: "images/products/mama-builds-brighter-tomorrows/charcoal-back.webp" },
      forest:     { front: "images/products/mama-builds-brighter-tomorrows/forest-front.webp", back: "images/products/mama-builds-brighter-tomorrows/forest-back.webp" }
    }
  },
  {
    id: "home-is-the-classroom",
    name: "Home Is the Classroom",
    price: 35,                                  // CONFIRM PRICE
    categories: ["women", "secular"],
    description: "FORGE chest logo on the front. HOME IS THE CLASSROOM illustration on the back.",
    sizes: ["S", "M", "L", "XL", "2XL"],        // CONFIRM SIZES
    colors: {
      olive:    { front: "images/products/home-is-the-classroom/olive-front.webp", back: "images/products/home-is-the-classroom/olive-back.webp" },
      cream:    { front: "images/products/home-is-the-classroom/cream-front.webp", back: "images/products/home-is-the-classroom/cream-back.webp" },
      navy:     { front: "images/products/home-is-the-classroom/navy-front.webp", back: "images/products/home-is-the-classroom/navy-back.webp" },
      black:    { front: "images/products/home-is-the-classroom/black-front.webp", back: "images/products/home-is-the-classroom/black-back.webp" },
      slate:    { front: "images/products/home-is-the-classroom/slate-front.webp", back: "images/products/home-is-the-classroom/slate-back.webp" },
      heather:  { front: "images/products/home-is-the-classroom/heather-front.webp", back: "images/products/home-is-the-classroom/heather-back.webp" }
    }
  },
  {
    id: "learn-build-lead",
    name: "Learn Build Lead",
    price: 29.99,
    categories: ["boys", "secular"],
    description: "LEARN BUILD LEAD on the front. A BRIGHTER GENERATION with the Forge anvil on the back.",
    sizes: ["XS", "S", "M", "L", "XL"],         // youth sizes, CONFIRM
    colors: {
      light_blue: { front: "images/products/learn-build-lead/light_blue-front.webp", back: "images/products/learn-build-lead/light_blue-back.webp" },
      bright_red: { front: "images/products/learn-build-lead/bright_red-front.webp", back: "images/products/learn-build-lead/bright_red-back.webp" },
      natural:    { front: "images/products/learn-build-lead/natural-front.webp", back: "images/products/learn-build-lead/natural-back.webp" },
      sport_grey: { front: "images/products/learn-build-lead/sport_grey-front.webp", back: "images/products/learn-build-lead/sport_grey-back.webp" },
      white:      { front: "images/products/learn-build-lead/white-front.webp", back: "images/products/learn-build-lead/white-back.webp" }
    }
  },
  {
    id: "forge-knight",
    preview: "back",                           // opens on the back view
    name: "Forge Knight",
    price: 29.99,
    categories: ["boys", "secular"],
    description: "FORGE chest logo on the front. The Forge knight with FORGE LEARNING ACADEMY on the back.",
    sizes: ["XS", "S", "M", "L", "XL"],         // youth sizes, CONFIRM
    colors: {
      navy:       { front: "images/products/forge-knight/navy-front.webp", back: "images/products/forge-knight/navy-back.webp" },
      royal:      { front: "images/products/forge-knight/royal-front.webp", back: "images/products/forge-knight/royal-back.webp" },
      black:      { front: "images/products/forge-knight/black-front.webp", back: "images/products/forge-knight/black-back.webp" },
      bright_red: { front: "images/products/forge-knight/bright_red-front.webp", back: "images/products/forge-knight/bright_red-back.webp" }
    }
  },
  {
    id: "forge-princess",
    name: "Forge Princess",
    price: 29.99,
    categories: ["girls", "secular"],
    description: "The Forge princess knight with FORGE LEARNING ACADEMY on the front.",
    sizes: ["XS", "S", "M", "L", "XL"],         // youth sizes, CONFIRM
    colors: {
      azalea:     { front: "images/products/forge-princess/azalea-front.webp", back: "images/products/forge-princess/azalea-back.webp" },
      light_pink: { front: "images/products/forge-princess/light_pink-front.webp", back: "images/products/forge-princess/light_pink-back.webp" },
      natural:    { front: "images/products/forge-princess/natural-front.webp", back: "images/products/forge-princess/natural-back.webp" },
      white:      { front: "images/products/forge-princess/white-front.webp", back: "images/products/forge-princess/white-back.webp" },
      sport_grey: { front: "images/products/forge-princess/sport_grey-front.webp", back: "images/products/forge-princess/sport_grey-back.webp" },
      black:      { front: "images/products/forge-princess/black-front.webp", back: "images/products/forge-princess/black-back.webp" }
    }
  },
  {
    id: "created-to-do-great-things",
    preview: "back",                           // opens on the back view
    name: "Created to Do Great Things",
    price: 29.99,
    categories: ["girls", "secular"],
    description: "CREATED TO DO GREAT THINGS script with a crown on the front. The Forge princess knight on the back.",
    sizes: ["XS", "S", "M", "L", "XL"],         // youth sizes, CONFIRM
    colors: {
      light_pink: { front: "images/products/created-to-do-great-things/light_pink-front.webp", back: "images/products/created-to-do-great-things/light_pink-back.webp" },
      azalea:     { front: "images/products/created-to-do-great-things/azalea-front.webp", back: "images/products/created-to-do-great-things/azalea-back.webp" },
      natural:    { front: "images/products/created-to-do-great-things/natural-front.webp", back: "images/products/created-to-do-great-things/natural-back.webp" },
      sport_grey: { front: "images/products/created-to-do-great-things/sport_grey-front.webp", back: "images/products/created-to-do-great-things/sport_grey-back.webp" },
      black:      { front: "images/products/created-to-do-great-things/black-front.webp", back: "images/products/created-to-do-great-things/black-back.webp" }
    }
  },
  {
    id: "kinder-braver-smarter-stronger",
    preview: "back",                           // opens on the back view
    name: "Kinder Braver Smarter Stronger",
    price: 29.99,
    categories: ["girls", "secular"],
    description: "Small Forge princess knight on the front. Rainbow and crown with KINDER BRAVER SMARTER STRONGER on the back.",
    sizes: ["XS", "S", "M", "L", "XL"],         // youth sizes, CONFIRM
    colors: {
      navy:       { front: "images/products/kinder-braver-smarter-stronger/navy-front.webp", back: "images/products/kinder-braver-smarter-stronger/navy-back.webp" },
      azalea:     { front: "images/products/kinder-braver-smarter-stronger/azalea-front.webp", back: "images/products/kinder-braver-smarter-stronger/azalea-back.webp" },
      light_pink: { front: "images/products/kinder-braver-smarter-stronger/light_pink-front.webp", back: "images/products/kinder-braver-smarter-stronger/light_pink-back.webp" },
      gold:       { front: "images/products/kinder-braver-smarter-stronger/gold-front.webp", back: "images/products/kinder-braver-smarter-stronger/gold-back.webp" },
      natural:    { front: "images/products/kinder-braver-smarter-stronger/natural-front.webp", back: "images/products/kinder-braver-smarter-stronger/natural-back.webp" },
      black:      { front: "images/products/kinder-braver-smarter-stronger/black-front.webp", back: "images/products/kinder-braver-smarter-stronger/black-back.webp" }
    }
  }
];

/* BOOKS: sold through Lulu (our book printer), outside the shirt cart.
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
      luluLink: "https://svc.lulu.com/?items=099247fd-c4fc-4a3a-894a-e1e79bd3b787",                  // >>> PASTE: Lulu direct checkout link
      luluEmbed: "",                 // >>> or PASTE: Lulu embed code (single quotes, one line)
      label: "Buy the hardcover"
    }
  }
];

/* CHECKOUT HOOK
   order = { items:[{id,name,color,colorLabel,size,qty,unitPrice,lineTotal}], subtotal, currency }
   Return true if you handled checkout. See the guide for options. */
function forgeMerchCheckout(order) {
  if (SITE.checkoutUrl) {
    window.location.href = SITE.checkoutUrl;
    return true;
  }
  return false; // not connected yet: the cart shows an honest notice
}

/* SHIPPING (used by the cart and by checkout)
   freeOver: order subtotal for free standard shipping. flatRate: shipping under that.
   expedited: price of expedited shipping. Offered only when every shirt in the cart is an adult
   (PODpartner) shirt, and charged in full even on orders over freeOver. Set to 0 to turn it off. */
var SHIPPING = { freeOver: 70, flatRate: 12, expedited: 44.99, countries: ["US"] };

/* Lets the checkout server read this file. Leave this line last. */
if (typeof module !== "undefined") module.exports = { SITE: SITE, COLORS: COLORS, PRODUCTS: PRODUCTS, TRACKS: TRACKS, SHIPPING: SHIPPING, BOOKS: BOOKS };
