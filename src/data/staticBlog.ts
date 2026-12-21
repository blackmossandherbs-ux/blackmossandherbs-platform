/**
 * Static Clinical Wisdom articles, copied exactly from the existing
 * article copy in prisma/seed.js (previously stored in the external
 * database). Served directly by Cloudflare Pages so the public site
 * does not depend on any external database. Black's instruction,
 * 21 Dec 2026: put the articles into the site, no blockers.
 */
export interface StaticBlogPost {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    coverImage: string;
    category: string;
    tags: string[];
    authorPersona: string;
    published: boolean;
    publishedAt: Date;
    createdAt: Date;
    updatedAt: Date;
}

const RAW_POSTS = [
    {
        "id": "sea-moss-what-it-is-and-how-to-use-it",
        "title": "Sea Moss: What It Is and How to Use It",
        "slug": "sea-moss-what-it-is-and-how-to-use-it",
        "excerpt": "Wildcrafted sea moss, in plain terms: what it is, the forms it comes in, and how to make gel at home.",
        "content": "Sea moss is a red seaweed that grows on Atlantic rocks and reefs. It is harvested wild, dried in the sun, and sold raw — or made into gel, capsules and powder. It is known for being mineral-dense: it naturally contains iodine, iron, magnesium, zinc and calcium, among others.\n\nThe most common way to use it is as a gel. Soak the raw moss in clean water for 12 to 24 hours, rinse it well, then blend it with a little fresh water until smooth. Keep the gel in a sealed jar in the fridge and use it within two to three weeks. A spoonful a day in a smoothie is how most people take it.\n\nOne thing worth knowing before you start: sea moss contains iodine. If you take thyroid medication, or you already eat a lot of iodine-rich food, speak to a qualified health professional first. That is the honest side of it — a traditional food with real minerals, and a real consideration to go with it.",
        "coverImage": "/images/sea_moss_gold.webp",
        "category": "Sea Moss",
        "tags": [
            "sea moss",
            "minerals",
            "beginners"
        ],
        "authorPersona": "ALCHEMIST",
        "published": true,
        "publishedAt": "2026-12-10T00:00:00.000Z",
        "createdAt": "2026-12-10T00:00:00.000Z",
        "updatedAt": "2026-12-10T00:00:00.000Z"
    },
    {
        "id": "alkaline-plate-everyday-eating",
        "title": "The Alkaline Plate: Everyday Eating, the Simple Way",
        "slug": "alkaline-plate-everyday-eating",
        "excerpt": "Plant-based, whole foods, no fuss: what an alkaline plate actually looks like at breakfast, lunch and dinner.",
        "content": "Alkaline eating, in the tradition Dr. Sebi taught, is simple at its core: food as it grows. Vegetables, fruit, whole grains like fonio, spelt and teff, nuts and seeds, and natural sweeteners like agave and date sugar. What is left out is just as simple: heavily processed food, dairy, refined sugar and artificial additives.\n\nA plate might look like this. Breakfast: spelt porridge with fruit. Lunch: a big salad with chickpeas and avocado. Dinner: steamed vegetables with fonio and walnut butter. Nothing fancy, nothing you need a special shop for — most of it is in a regular market.\n\nThis is a traditional way of eating, not a medical treatment. It does not diagnose or cure anything. What it does is put real, whole food in front of you every day, and that is a solid place to start from.",
        "coverImage": "/images/wisdom/alkaline-diet.png",
        "category": "Nutrition",
        "tags": [
            "alkaline",
            "food",
            "nutrition"
        ],
        "authorPersona": "HERBALIST",
        "published": true,
        "publishedAt": "2026-12-10T00:00:00.000Z",
        "createdAt": "2026-12-10T00:00:00.000Z",
        "updatedAt": "2026-12-10T00:00:00.000Z"
    },
    {
        "id": "herbal-teas-slow-ritual",
        "title": "Herbal Teas: A Slow Ritual for Busy Days",
        "slug": "herbal-teas-slow-ritual",
        "excerpt": "Hot water, dried herbs, ten quiet minutes: how to brew a proper herbal tea and make it a daily habit.",
        "content": "A herbal tea is the simplest way to meet a plant. Hot water, a spoonful of dried herb, a lid on the cup, ten minutes to steep. The lid matters — it keeps the aromatic oils in the cup instead of letting them drift away with the steam.\n\nStart with the gentle ones. Nettle leaf makes a green, mineral-tasting tea. Raspberry leaf is soft and traditional. Blue vervain is bitter and calming, best in the evening. Mullein leaf is the one people reach for when their chest feels heavy in winter. One herb at a time is enough — learn how each one tastes before you start blending.\n\nThe ritual is the point as much as the tea. Ten minutes with a hot cup, no phone, no rush. Keep your dried herbs in sealed jars away from light and they will hold their strength for months.",
        "coverImage": "/images/herbal_tea.webp",
        "category": "Herbalism",
        "tags": [
            "tea",
            "herbs",
            "ritual"
        ],
        "authorPersona": "HERBALIST",
        "published": true,
        "publishedAt": "2026-12-10T00:00:00.000Z",
        "createdAt": "2026-12-10T00:00:00.000Z",
        "updatedAt": "2026-12-10T00:00:00.000Z"
    }
] as const;

export const STATIC_BLOG_POSTS: StaticBlogPost[] = RAW_POSTS.map((post) => ({
    ...post,
    tags: [...post.tags],
    publishedAt: new Date(post.publishedAt),
    createdAt: new Date(post.createdAt),
    updatedAt: new Date(post.updatedAt),
}));
