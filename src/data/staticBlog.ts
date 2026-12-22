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
    inlineImages?: readonly { readonly afterParagraphStartingWith: string; readonly src: string; readonly alt: string; readonly caption: string }[];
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
        "content": "Sea moss is a seaweed that grows wild on rocks and reef beds in the sea. It comes in different colours — golden, purple and more — depending on the waters it grows in. It is harvested wild, dried in the sun, and sold raw — or made into gel, capsules and powder. It is known for being mineral-dense: it naturally contains iodine, iron, magnesium, zinc and calcium, among others.\n\nYou'd have about 70 to 80 grams of dry sea moss on the scales. That's a good amount that I already know, once it's loose and gelatinous, will come up to about in between 1000 and 1500 millilitres in height in my two litre Vitamix. That's where I know to put the water in to a certain degree. I could put it higher, but that's just a good rough amount, because that still leaves space at the top of the blender.\n\nThe first soak\n\nBasically the first soak is just putting it in a bowl, basin or a tub where it can be submerged in water, completely covered. Completely covered in water so it can rehydrate and start to uncurl and soften up and become more active.\n\nAfter half an hour, an hour, it would have probably started to uncurl and become a lot looser. So I'd probably just drain out that water again, and then the second soak is when I would put in spring water. Because now I'm going to leave it for at least four to five hours in spring water, the same way, submerged. But because it's for a longer amount of time, I'm putting it with spring water.\n\nIn the middle, or in the last hour, if you had more running natural waters, you could probably take out the water. But if you had limited water, then an hour or two before, you could cut up lemons or limes and distribute that within the bowl, basin or tub that you have the sea moss in. The reason for this is that, just the same as meat, it's to get the rawness of the sea out of the sea moss and bring it to a more natural smell.\n\nAfter five hours, the sea moss is ready to probably be blended by now. (Depending on the type of sea moss, which, with experience, you'll start to understand, depending on what region and what colour and spectrum of sea moss you're dealing with, you'll start to understand how long you can do each process, in between each process.)\n\nBecause the lemons and limes will be in the tub, little bits of lemon and lime break off, and you don't necessarily want that in the sea moss blend, if you're making it raw. So what I would do is pour out all the water until it's just the sea moss in a bowl. Then I would, by hand, take the sea moss in little tiny chunks and just rinse it under a distilled tap, or with spring water. Drip the water over the sea moss so any debris of lemon or lime can come off. Then put it into a clean bowl.\n\nThen, from there, I put it into the blender. By this time the sea moss would be looking like loose spaghetti, very gelatinous, sitting in the blender.\n\nNow depending on how your sea moss was processed, your water may look dirty or clean. So it's your discretion whether you use some of that water to blend the sea moss in, but I would probably use clean spring water to do the blend with. And I would just make it the same height as the sea moss, amount of water.\n\nThen you blend for one or two minutes, depending on the blender, until smooth, like loose jelly, when you get it to a consistency that you want.\n\nLet it rest for a little while, because the bubbles will be coming from the bottom, so you want it just to relax and settle a little bit.\n\nFrom there, depending on what size jars you have, and how thick you've diluted it or how loose you've diluted it, will be how much you get back. That's depending on a lot of variables, but the more you do it, the more you'll get the consistency that you like and that you want.\n\nAlways try to use glass jars when storing your sea moss. However, if you can't, plastic is okay.\n\nLet it sit on the side for a couple of hours, until a lot of the bubbles have gone, and it's relaxed, and it's not reacting anymore, and it's settled down. Then tighten the lid, and put it in the fridge.\n\nAfter four to five hours, your sea moss will be ready and will probably have set.\n\nSea moss can be stored for two to three weeks. But always check your sea moss, because there will be variables, like temperature changes, how long you keep your refrigerator doors open, the type of sea moss you've used, how much water to sea moss ratio you've used. So if you haven't used the same method or the same criteria, then there could always be a change. So because it's natural, you have to think about it in a natural way.\n\nEnjoy.\n\nBlack Moss and Herbs.\n\nOne thing worth knowing before you start: sea moss contains iodine. If you take thyroid medication, or you already eat a lot of iodine-rich food, speak to a qualified health professional first. That is the honest side of it — a traditional food with real minerals, and a real consideration to go with it.",
        "coverImage": "/images/sea_moss_gold.webp",
        "inlineImages": [
            { "afterParagraphStartingWith": "Sea moss is a seaweed", "src": "/images/blog/sea-moss-purple-and-golden.jpg", "alt": "Purple and golden dry sea moss side by side", "caption": "Purple and golden dry sea moss." },
            { "afterParagraphStartingWith": "You'd have about 70 to 80 grams", "src": "/images/blog/sea-moss-on-scales.jpg", "alt": "Dry purple sea moss weighed on scales", "caption": "Weighing the dry sea moss." },
            { "afterParagraphStartingWith": "Basically the first soak", "src": "/images/blog/sea-moss-soaking-bowl.jpg", "alt": "Sea moss soaking in a bowl with lemons, limes and dry sea moss around it", "caption": "The soak, with lemons and limes ready." },
            { "afterParagraphStartingWith": "Always try to use glass jars", "src": "/images/blog/sea-moss-jars-mug.jpg", "alt": "Jars of fresh sea moss gel with a Black Moss and Herbs mug", "caption": "Fresh sea moss gel, jarred and ready for the fridge." }
        ],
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
        "updatedAt": "2026-12-22T00:00:00.000Z"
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
