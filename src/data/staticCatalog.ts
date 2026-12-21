/**
 * Static public catalog — the current 33 products Black stocks
 * (sea moss gel, dry sea moss, herbs/barks, two bundles), copied from
 * the existing seed data in prisma/seed.js with off-sale items excluded
 * (see OFF_SALE_EXCLUSIONS in ProductService). Served directly by
 * Cloudflare Pages so the public site does not depend on any external
 * database. Black's instruction, 21 Dec 2026: build it ourselves on
 * Cloudflare, free; e-commerce implementation decided later.
 * Ginger & Honey and Purple Moss Ginger Honey Cinnamon jars are not
 * listed yet (purple price unconfirmed) — add them here when Black says.
 */
import type { Product } from '@/services/ProductService';

const LISTED_AT = new Date('2026-12-13T00:00:00.000Z');

type StaticProduct = Omit<Product, 'createdAt' | 'updatedAt'>;

const STATIC_PRODUCTS: StaticProduct[] = [
    {
        "id": "sea-moss-gold-gel",
        "name": "Sea Moss Gold Gel",
        "slug": "sea-moss-gold-gel",
        "description": "Wildcrafted Sea Moss Gold in Gel form, harvested from Atlantic coastal waters. Sea moss is a genuinely mineral-dense seaweed with real published research behind it — and a real iodine consideration worth knowing before you take it daily. See \"The Research\" on this page for both sides. Contains 92 minerals. Daily immune support.",
        "price": 29.99,
        "images": [
            "/images/products/raw-golden-sea-moss-gel.jpg"
        ],
        "category": "Sea Moss",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": true
    },
    {
        "id": "purple-sea-moss-gel",
        "name": "Purple Sea Moss Gel",
        "slug": "purple-sea-moss-gel",
        "description": "Wildcrafted Purple Sea Moss in Gel form, harvested from Atlantic coastal waters. Sea moss is a genuinely mineral-dense seaweed with real published research behind it — and a real iodine consideration worth knowing before you take it daily. See \"The Research\" on this page for both sides. Rich in anthocyanins and antioxidants.",
        "price": 34.99,
        "images": [
            "/images/products/raw-purple-moss-gel.jpg"
        ],
        "category": "Sea Moss",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": true
    },
    {
        "id": "mango-infused-sea-moss-gel",
        "name": "Mango Infused Sea Moss Gel",
        "slug": "mango-infused-sea-moss-gel",
        "description": "Wildcrafted Mango Infused Sea Moss in Gel form, harvested from Atlantic coastal waters. Sea moss is a genuinely mineral-dense seaweed with real published research behind it — and a real iodine consideration worth knowing before you take it daily. See \"The Research\" on this page for both sides. Tropical flavor with mineral benefits.",
        "price": 34.99,
        "images": [
            "/images/products/mango-sea-moss-gel.jpg"
        ],
        "category": "Sea Moss",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": true
    },
    {
        "id": "strawberry-infused-sea-moss-gel",
        "name": "Strawberry Infused Sea Moss Gel",
        "slug": "strawberry-infused-sea-moss-gel",
        "description": "Wildcrafted Strawberry Infused Sea Moss in Gel form, harvested from Atlantic coastal waters. Sea moss is a genuinely mineral-dense seaweed with real published research behind it — and a real iodine consideration worth knowing before you take it daily. See \"The Research\" on this page for both sides. Berry antioxidant boost.",
        "price": 34.99,
        "images": [
            "/images/products/strawberry-sea-moss-gel.jpg"
        ],
        "category": "Sea Moss",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": true
    },
    {
        "id": "sea-moss-gold-raw",
        "name": "Sea Moss Gold Raw",
        "slug": "sea-moss-gold-raw",
        "description": "Wildcrafted Sea Moss Gold in Raw form, harvested from Atlantic coastal waters. Sea moss is a genuinely mineral-dense seaweed with real published research behind it — and a real iodine consideration worth knowing before you take it daily. See \"The Research\" on this page for both sides. Make your own gel at home.",
        "price": 24.99,
        "images": [
            "/images/sea_moss_gold.webp"
        ],
        "category": "Sea Moss",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": true
    },
    {
        "id": "purple-sea-moss-raw",
        "name": "Purple Sea Moss Raw",
        "slug": "purple-sea-moss-raw",
        "description": "Wildcrafted Purple Sea Moss in Raw form, harvested from Atlantic coastal waters. Sea moss is a genuinely mineral-dense seaweed with real published research behind it — and a real iodine consideration worth knowing before you take it daily. See \"The Research\" on this page for both sides. Premium raw purple moss.",
        "price": 29.99,
        "images": [
            "/images/sea_moss_purple.webp"
        ],
        "category": "Sea Moss",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": true
    },
    {
        "id": "burdock-root-cut-root",
        "name": "Burdock Root Cut Root",
        "slug": "burdock-root-cut-root",
        "description": "Burdock Root Cut Root, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Traditional tea root.",
        "price": 19.99,
        "images": [
            "/images/burdock_root.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    },
    {
        "id": "sarsaparilla-cut-root",
        "name": "Sarsaparilla Cut Root",
        "slug": "sarsaparilla-cut-root",
        "description": "Sarsaparilla Cut Root, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Traditional iron tonic tea.",
        "price": 21.99,
        "images": [
            "/images/sarsaparilla.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    },
    {
        "id": "dandelion-root-cut-root",
        "name": "Dandelion Root Cut Root",
        "slug": "dandelion-root-cut-root",
        "description": "Dandelion Root Cut Root, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Bitter detox tea.",
        "price": 18.99,
        "images": [
            "/images/dandelion_root.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    },
    {
        "id": "cascara-sagrada-bark",
        "name": "Cascara Sagrada Bark",
        "slug": "cascara-sagrada-bark",
        "description": "Cascara Sagrada Bark, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Traditional stimulant-laxative bark — not for daily use, see the safety note in \"The Research\" below.",
        "price": 24.99,
        "images": [
            "/images/cascara_sagrada.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    },
    {
        "id": "valerian-root-root-tea",
        "name": "Valerian Root Root Tea",
        "slug": "valerian-root-root-tea",
        "description": "Valerian Root Root Tea, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Relaxing bedtime tea.",
        "price": 25.99,
        "images": [
            "/images/herbal_tea.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    },
    {
        "id": "elderberry-syrup-kit",
        "name": "Elderberry Syrup Kit",
        "slug": "elderberry-syrup-kit",
        "description": "Elderberry Syrup Kit, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Make your own immune syrup.",
        "price": 29.99,
        "images": [
            "/images/elderberry.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    },
    {
        "id": "elderberry-dried-berries",
        "name": "Elderberry Dried Berries",
        "slug": "elderberry-dried-berries",
        "description": "Elderberry Dried Berries, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Immune boosting berries.",
        "price": 24.99,
        "images": [
            "/images/elderberry.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    },
    {
        "id": "blue-vervain-loose-tea",
        "name": "Blue Vervain Loose Tea",
        "slug": "blue-vervain-loose-tea",
        "description": "Blue Vervain Loose Tea, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Nervous system relaxant.",
        "price": 24.99,
        "images": [
            "/images/herbal_tea.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    },
    {
        "id": "red-clover-blossoms",
        "name": "Red Clover Blossoms",
        "slug": "red-clover-blossoms",
        "description": "Red Clover Blossoms, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Blood purifier tea.",
        "price": 22.99,
        "images": [
            "/images/herbal_tea.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    },
    {
        "id": "nettle-leaf-tea",
        "name": "Nettle Leaf Tea",
        "slug": "nettle-leaf-tea",
        "description": "Nettle Leaf Tea, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Allergy fighting tea.",
        "price": 19.99,
        "images": [
            "/images/herbal_tea.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    },
    {
        "id": "raspberry-leaf-tea",
        "name": "Raspberry Leaf Tea",
        "slug": "raspberry-leaf-tea",
        "description": "Raspberry Leaf Tea, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Womb toning tea.",
        "price": 19.99,
        "images": [
            "/images/herbal_tea.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    },
    {
        "id": "mullein-leaf-tea",
        "name": "Mullein Leaf Tea",
        "slug": "mullein-leaf-tea",
        "description": "Mullein Leaf Tea, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Respiratory support tea.",
        "price": 21.99,
        "images": [
            "/images/herbal_tea.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    },
    {
        "id": "guaco-tea",
        "name": "Guaco Tea",
        "slug": "guaco-tea",
        "description": "Guaco Tea, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Tropical lung support.",
        "price": 27.99,
        "images": [
            "/images/herbal_tea.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    },
    {
        "id": "dr-sebi-essentials",
        "name": "Dr. Sebi Essentials",
        "slug": "dr-sebi-essentials",
        "description": "All the core alkaline herbs in one mega pack.",
        "price": 199.99,
        "images": [
            "/images/sea_moss_gold.webp"
        ],
        "category": "Bundles",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": true,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": true
    },
    {
        "id": "fast-and-cleanse",
        "name": "Fast & Cleanse",
        "slug": "fast-and-cleanse",
        "description": "Everything you need for a 7-day fast.",
        "price": 109.99,
        "images": [
            "/images/cascara_sagrada.webp"
        ],
        "category": "Bundles",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": true,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": true
    },
    {
        "id": "chaparral-tea",
        "name": "Chaparral Tea",
        "slug": "chaparral-tea",
        "description": "Chaparral Tea, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Rejuvenating herbal tea.",
        "price": 18.99,
        "images": [
            "/images/herbal_tea.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    },
    {
        "id": "nopal-tea",
        "name": "Nopal Tea",
        "slug": "nopal-tea",
        "description": "Nopal Tea, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Rejuvenating herbal tea.",
        "price": 18.99,
        "images": [
            "/images/herbal_tea.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    },
    {
        "id": "sage-tea",
        "name": "Sage Tea",
        "slug": "sage-tea",
        "description": "Sage Tea, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Rejuvenating herbal tea.",
        "price": 18.99,
        "images": [
            "/images/herbal_tea.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    },
    {
        "id": "thyme-tea",
        "name": "Thyme Tea",
        "slug": "thyme-tea",
        "description": "Thyme Tea, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Rejuvenating herbal tea.",
        "price": 18.99,
        "images": [
            "/images/herbal_tea.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    },
    {
        "id": "oregano-tea",
        "name": "Oregano Tea",
        "slug": "oregano-tea",
        "description": "Oregano Tea, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Rejuvenating herbal tea.",
        "price": 18.99,
        "images": [
            "/images/herbal_tea.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    },
    {
        "id": "basil-tea",
        "name": "Basil Tea",
        "slug": "basil-tea",
        "description": "Basil Tea, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Rejuvenating herbal tea.",
        "price": 18.99,
        "images": [
            "/images/herbal_tea.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    },
    {
        "id": "dill-tea",
        "name": "Dill Tea",
        "slug": "dill-tea",
        "description": "Dill Tea, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Rejuvenating herbal tea.",
        "price": 18.99,
        "images": [
            "/images/herbal_tea.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    },
    {
        "id": "cilantro-tea",
        "name": "Cilantro Tea",
        "slug": "cilantro-tea",
        "description": "Cilantro Tea, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Rejuvenating herbal tea.",
        "price": 18.99,
        "images": [
            "/images/herbal_tea.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    },
    {
        "id": "parsley-tea",
        "name": "Parsley Tea",
        "slug": "parsley-tea",
        "description": "Parsley Tea, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Rejuvenating herbal tea.",
        "price": 18.99,
        "images": [
            "/images/herbal_tea.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    },
    {
        "id": "savory-tea",
        "name": "Savory Tea",
        "slug": "savory-tea",
        "description": "Savory Tea, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Rejuvenating herbal tea.",
        "price": 18.99,
        "images": [
            "/images/herbal_tea.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    },
    {
        "id": "tarragon-tea",
        "name": "Tarragon Tea",
        "slug": "tarragon-tea",
        "description": "Tarragon Tea, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Rejuvenating herbal tea.",
        "price": 18.99,
        "images": [
            "/images/herbal_tea.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    },
    {
        "id": "marjoram-tea",
        "name": "Marjoram Tea",
        "slug": "marjoram-tea",
        "description": "Marjoram Tea, wildcrafted and prepared in the alkaline tradition Dr. Sebi taught. This is a traditional herb with a long global history of use — where we have real clinical research to back a specific benefit, we've cited it below rather than just claiming it. Rejuvenating herbal tea.",
        "price": 18.99,
        "images": [
            "/images/herbal_tea.webp"
        ],
        "category": "Herbs",
        "tags": [],
        "benefits": [],
        "stock": 50,
        "isBundle": false,
        "bundleItems": [],
        "therapeuticGoals": [],
        "active": true,
        "featured": false
    }
];

export const staticCatalog: Product[] = STATIC_PRODUCTS.map(p => ({
    ...p,
    createdAt: LISTED_AT,
    updatedAt: LISTED_AT,
}));
