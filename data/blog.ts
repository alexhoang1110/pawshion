export const BLOG_CATEGORIES = ["Fit & Style Guides", "Pet Care & Safety", "Seasonal Trends & Gifting"] as const;
export type BlogCategory = typeof BLOG_CATEGORIES[number];

export type BlogSection = {
  id: string;
  title: string;
  paragraphs: string[];
  note?: string;
  link?: { label: string; href: string };
  sizeChart?: boolean;
};

export type BlogArticle = {
  slug: string;
  category: BlogCategory;
  title: string;
  shortTitle: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  introduction: string;
  sections: BlogSection[];
  takeaway: string;
  cta: { label: string; href: string };
};

export const blogArticles: BlogArticle[] = [
  {
    slug: "how-to-measure-your-pet",
    category: "Fit & Style Guides",
    title: "How to Measure Your Pet for the Perfect Fit",
    shortTitle: "A little measuring. A much better fit.",
    excerpt: "Finding the right size for collars, harnesses, and sweaters is key for comfort. Follow our step-by-step guide to ensure a perfect fit and avoid returns!",
    image: "/blog/measure-your-pet.png",
    imageAlt: "Pawshion measuring guide with a Poodle, a cat and a tape measure showing neck, chest and back measurements",
    introduction: "A comfortable outfit starts with three simple measurements: neck, chest and back length. Grab a soft measuring tape and keep your pet standing naturally while you measure.",
    sections: [
      {
        id: "neck", title: "01. Measure the neck",
        paragraphs: ["Wrap the measuring tape around the base of your pet’s neck. This is where collars or shirt collars usually sit."],
        note: "Do not pull the tape too tightly. Leave about two fingers of space between the measuring tape and your pet’s neck for a comfortable fit and easy breathing.",
      },
      {
        id: "chest", title: "02. Measure the chest",
        paragraphs: ["This is the most important measurement for sweaters, hoodies, harnesses, and vests. Measure around the widest part of the ribcage, usually right behind the front legs."],
        note: "Allow about 1–2 cm for pets with thick or fluffy fur, and check the garment’s own size guidance. Your pet should be able to run, stretch and lie down comfortably.",
      },
      {
        id: "back", title: "03. Measure the back length",
        paragraphs: ["Place the start of the tape measure at the base of the neck, where you measured in Step 1. Measure from the base of the shoulders, rather than the top of the head, and run the tape straight down the spine to the base of the tail.", "Back length helps you choose coats or full-length shirts that fit properly. Avoid pieces that are too short or so long that they cover the tail and get in the way when your pet uses the bathroom."],
      },
      {
        id: "size-guide", title: "04. Use weight as a starting point",
        paragraphs: ["These broad weight groups are a starting point, not a universal size chart. Chest, neck and back measurements—and the size chart for the particular garment—come first."],
        sizeChart: true,
        link: { label: "Try our Size Finder", href: "/size-finder" },
      },
      {
        id: "between-sizes", title: "Between two sizes?",
        paragraphs: ["If your pet’s measurements fall on the border between two sizes—for example, the chest fits a Size M but the back length points to a Size L—consider the larger size for comfort, provided the neck and chest still fit securely. Reach out to Pawshion for personalized advice."],
        link: { label: "Ask us about the fit", href: "mailto:hello@pawshion.com?subject=Help%20with%20my%20pet%27s%20fit" },
      },
    ],
    takeaway: "Measure your pet, not just their breed. A good fit leaves room for all the things they love to do.",
    cta: { label: "Find their perfect fit", href: "/size-finder" },
  },
  {
    slug: "transitioning-into-autumn-style", category: "Seasonal Trends & Gifting",
    title: "Seasonal Pawshion: Transitioning into Autumn Style",
    shortTitle: "New season. Same little style icon.",
    excerpt: "The air is crisp! It’s time to blend signature Pawshion styles with essential warmth. Discover our favorite ways to mix and match accessories for the perfect autumn look.",
    image: "/blog/autumn-style.png",
    imageAlt: "Pawshion autumn styling illustration with a Poodle, a cat, a patterned knit, a denim vest and a brown jacket",
    introduction: "A season of layering and comfort. Transitioning into the season means more textures, deeper colors, and functional layers. At Pawshion, we blend signature style with comfort, making it easy for modern pet parents. Here are our favorite autumn mix-and-match strategies.",
    sections: [
      {
        id: "patterned-knits", title: "01. Patterned knits and classic collars",
        paragraphs: ["A bold patterned knit sweater pairs beautifully with a simple collar. Let one print take the lead and keep the other details quiet for a balanced autumn look.", "Start with a colorful knit, then choose a coordinating accessory that stays comfortably clear of the neckline."],
        link: { label: "Explore the Rainbow Knit Sweater", href: "/shop/1" },
      },
      {
        id: "vest-layer", title: "02. The all-weather vest layer",
        paragraphs: ["Comfort means functional warmth. A versatile vest over a light hoodie or knit adds texture and a little extra coverage when the weather calls for it.", "Keep layers light enough for natural movement. Check the chest and shoulders with both pieces on, and choose warmth to suit the actual temperature and your pet’s coat."],
        link: { label: "Meet the Green Checker Knit Vest", href: "/shop/14" },
      },
      {
        id: "textured-hoodies", title: "03. Textured corduroy hoodies",
        paragraphs: ["A textured corduroy hoodie is an autumn styling idea that brings warmth and character as a standalone piece for a walk. Earthy tones pair easily with checks, denim and simple accessories.", "For a hoodie from our current collection, explore the Colorpop style and check its fit and care notes before choosing your size."],
        link: { label: "See the Colorpop Hoodie", href: "/shop/2" },
      },
    ],
    takeaway: "Build the look around comfort. One favorite texture, a simple accessory, and room to move.",
    cta: { label: "Explore the collection", href: "/shop" },
  },
  {
    slug: "eco-friendly-fabrics-for-sensitive-pets", category: "Pet Care & Safety",
    title: "Essential Eco-Friendly Fabrics for Sensitive Pets",
    shortTitle: "Thoughtful fabrics. Softer everyday moments.",
    excerpt: "Our commitment to sustainability starts with fabric selection. Get to know the materials behind thoughtful choices for your pet’s comfort and sensitive skin.",
    image: "/blog/eco-friendly-fabrics.png",
    imageAlt: "Pawshion fabric guide showing a dog and cat wrapped in natural-colored textiles with cotton and leafy illustrations",
    introduction: "Style with a conscience. For modern pet parents, style is important, but comfort and sustainability are essential. Responsible fabric choices are a starting point for a more thoughtful wardrobe. Here is our guide to materials worth getting to know.",
    sections: [
      {
        id: "organic-cotton", title: "01. Organic cotton (certified)",
        paragraphs: ["Soft, breathable cotton is an option for items that sit directly against your pet’s skin. When choosing organic cotton, look for certification information on the individual product rather than relying on the word ‘natural’ alone.", "A garment’s complete fibre blend, dyes, finish and construction matter alongside its main material."],
      },
      {
        id: "recycled-polyester", title: "02. Recycled polyester performance fabrics",
        paragraphs: ["Recycled polyester offers an option for durable, functional outer layers. Performance fabrics can bring useful features to autumn vests, depending on how the fabric is constructed and finished.", "Check the product specifications for water resistance, warmth and recycled content. Those features should be confirmed for each garment."],
      },
      {
        id: "bamboo-viscose", title: "03. Bamboo viscose",
        paragraphs: ["Bamboo viscose is known for a smooth, silk-like feel and is often considered for lightweight styles. Look at the full composition and care instructions to understand how a particular piece will feel and wear.", "Fibre names alone do not establish a garment’s environmental impact or guarantee that it suits every sensitive pet."],
      },
      {
        id: "thoughtful-choice", title: "A thoughtful choice starts with the label",
        paragraphs: ["Use this guide to compare fabrics, then check the composition, certification and care information for the item you choose. The fabrics and certifications illustrated here are material examples, not a certification claim for every Pawshion product."],
        link: { label: "Explore our approach to comfort", href: "/about" },
      },
    ],
    takeaway: "Choose with curiosity: how it feels, what it contains, and how you will care for it all matter.",
    cta: { label: "Get to know Pawshion", href: "/about" },
  },
  {
    slug: "gifts-for-modern-pet-parents", category: "Seasonal Trends & Gifting",
    title: "Pawshion Picks: Top Gifts for Modern Pet Parents",
    shortTitle: "Good gifts for very good company.",
    excerpt: "Modern pet parenting calls for signature style and everyday comfort. Discover our curated gift ideas for a thoughtful surprise they’ll love.",
    image: "/blog/pet-gift-guide.png",
    imageAlt: "Pawshion pet gift recommendations with a wrapped present, patterned sweater, collar, leash and a cozy pet bed",
    introduction: "Gifts that blend style and comfort. Finding a gift for a modern pet parent? Think comfort, everyday usefulness and a little personality. Our Pawshion picks make it simple to put together a thoughtful surprise.",
    sections: [
      {
        id: "outfit-bundle", title: "01. The curated outfit bundle",
        paragraphs: ["A signature knit paired with a coordinating collar makes a cohesive gift. Pick a color from the knit and echo it in the accessory for a look that feels considered.", "You can also create your own pairing from our current collection: a Rainbow Knit Sweater with a Dapper Dot Bow Tie. Choose each item separately and check the recipient’s measurements first."],
        link: { label: "Discover the Dapper Dot Bow Tie", href: "/shop/7" },
      },
      {
        id: "travel-kit", title: "02. The multi-function travel kit",
        paragraphs: ["Modern pet parents are often on the move. A useful travel-kit idea brings together a durable leash, a collapsing bowl and a practical bag.", "Choose pieces that suit their regular outings, pack easily and are simple to clean. This is a gift idea to assemble around their routine, rather than a ready-made kit in our current shop."],
      },
      {
        id: "personalized-set", title: "03. An engraved tag and collar set",
        paragraphs: ["A well-fitting collar with a simple metal buckle and an engraved tag adds a personal touch. Confirm the neck measurement and the details to engrave with the recipient before ordering.", "For a finishing touch from Pawshion’s current fashion accessories, a Blue Picnic Bandana makes an easy addition to a gift."],
        link: { label: "Take a look at the Blue Picnic Bandana", href: "/shop/6" },
      },
      {
        id: "gift-fit", title: "The best gift is a comfortable one",
        paragraphs: ["If you are unsure about size, ask for neck, chest and back measurements before selecting clothing. Thoughtful pairings start with the pet’s comfort and the parent’s everyday routine."],
        link: { label: "Read the measuring guide", href: "/blog/how-to-measure-your-pet" },
      },
    ],
    takeaway: "Make it personal, make it useful, and leave a little room for their own style.",
    cta: { label: "Find a little something", href: "/shop" },
  },
];

export const blogHref = (article: BlogArticle) => `/blog/${article.slug}`;
export function blogReadTime(article: BlogArticle) {
  const text = [article.introduction, ...article.sections.flatMap(section => [section.title, ...section.paragraphs, section.note ?? ""]), article.takeaway].join(" ");
  return `${Math.max(2, Math.ceil(text.split(/\s+/).length / 180))} min read`;
}
