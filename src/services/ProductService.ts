/**
 * Black Moss & Herbs Platform - Core Product Service
 */
import { staticCatalog } from '@/data/staticCatalog';

/**
 * Products taken off sale. They stay in the database (and visible in
 * admin) but are hidden from the shop, homepage, product pages, sitemap
 * and checkout. Remove an entry from these lists to put it back on sale.
 *
 * Black's instruction, 13 Dec 2026: he does not currently stock oils,
 * pantry goods, supplements, capsules or powders, so listing them would
 * be advertising products he does not have.
 */
export const HIDDEN_CATEGORIES = ['Oils', 'Pantry', 'Supplements'];

/** Any product whose name contains one of these terms is off sale. */
export const HIDDEN_NAME_TERMS = ['Capsules', 'Powder'];

/**
 * Individual products taken off sale the same way: bundles that promise
 * oil, pantry, capsule or supplement items inside them.
 */
export const HIDDEN_PRODUCT_SLUGS = [
    // Oil/pantry bundles
    'hair-growth-max',
    'immune-fortress',
    'kings-kit',
    'alkaline-kitchen',
    // Capsule/supplement bundles
    'starter-kit',
    'full-body-detox',
    'womb-wellness',
    'iron-vitality-bundle',
    // Sea moss powder — Black only stocks dry sea moss and gel (13 Dec 2026)
    'irish-moss-powder',
    // Elderberry gel — Black does not stock it; his Purple Moss Ginger
    // Honey Cinnamon jar takes its place once its database row exists
    // (same admin/DB step as Ginger & Honey). Hidden meanwhile so the
    // shop never lists a gel he does not have (13 Dec 2026).
    'sea-moss-&-elderberry-gel',
    // Gel blends Black does not make (13 Dec 2026)
    'sea-moss-&-burdock-gel',
    'sea-moss-&-bladderwrack-gel',
    'full-spectrum-sea-moss-gel',
];

/** Prisma where-fragment excluding everything off sale. Spread into queries. */
export const OFF_SALE_EXCLUSIONS = {
    category: { notIn: HIDDEN_CATEGORIES },
    slug: { notIn: HIDDEN_PRODUCT_SLUGS },
    NOT: HIDDEN_NAME_TERMS.map(term => ({
        name: { contains: term, mode: 'insensitive' as const },
    })),
};

/** True when a product is off sale under the rules above. */
export function isOffSale(product: { category: string; slug: string; name: string }): boolean {
    return (
        HIDDEN_CATEGORIES.includes(product.category) ||
        HIDDEN_PRODUCT_SLUGS.includes(product.slug) ||
        HIDDEN_NAME_TERMS.some(term => product.name.toLowerCase().includes(term.toLowerCase()))
    );
}

/**
 * Real product photos that replace the generic seeded images, keyed by
 * product slug. Black's own sea moss gel jars, photographed 13 Dec 2026
 * and cleaned up into studio shots the same night. The override photo is
 * shown first; the seeded image stays behind it in the gallery. Once the
 * database rows carry these paths, this map can go.
 */
export const PRODUCT_IMAGE_OVERRIDES: Record<string, string> = {
    'mango-infused-sea-moss-gel': '/images/products/mango-sea-moss-gel.jpg',
    'strawberry-infused-sea-moss-gel': '/images/products/strawberry-sea-moss-gel.jpg',
    'sea-moss-gold-gel': '/images/products/raw-golden-sea-moss-gel.jpg',
    'ginger-honey-sea-moss-gel': '/images/products/ginger-honey-sea-moss-gel.jpg',
    'purple-sea-moss-gel': '/images/products/raw-purple-moss-gel.jpg',
    'purple-moss-ginger-honey-cinnamon-gel': '/images/products/purple-moss-ginger-honey-cinnamon-gel.jpg',
};

/** Product images with any real-photo override moved to the front. */
export function withProductImages(product: { slug: string; images: string[] }): string[] {
    const override = PRODUCT_IMAGE_OVERRIDES[product.slug];
    if (!override) return product.images;
    return [override, ...product.images.filter(img => img !== override)];
}

export interface Product {
    id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    compareAtPrice?: number;
    images: string[];
    category: string;
    tags: string[];
    benefits: string[];
    stock: number;
    isBundle: boolean;
    bundleItems: string[];
    therapeuticGoals: string[];
    active: boolean;
    featured: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface ProductFilters {
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    featured?: boolean;
}

export interface ProductSort {
    field: 'price' | 'createdAt' | 'name';
    order: 'asc' | 'desc';
}

export class ProductService {
    /**
     * Public catalog is served from the static catalog in code
     * (src/data/staticCatalog.ts), not an external database, so the
     * site stays live 24/7 on Cloudflare Pages for free.
     * Black's instruction, 21 Dec 2026. E-commerce/checkout
     * implementation is a later decision — this only lists products.
     */
    private static catalog(): Product[] {
        return staticCatalog
            .filter(p => p.active && !isOffSale(p))
            .map(p => ({ ...p, images: withProductImages(p) }));
    }

    static async getProducts(filters?: ProductFilters, sort?: ProductSort): Promise<Product[]> {
        if (filters?.category && HIDDEN_CATEGORIES.includes(filters.category)) return [];
        let products = this.catalog();
        if (filters?.category && filters.category !== 'All Products') {
            products = products.filter(p => p.category === filters.category);
        }
        if (filters?.featured !== undefined) products = products.filter(p => p.featured === filters.featured);
        if (filters?.minPrice !== undefined) products = products.filter(p => p.price >= filters.minPrice!);
        if (filters?.maxPrice !== undefined) products = products.filter(p => p.price <= filters.maxPrice!);
        const field = sort?.field ?? 'createdAt';
        const dir = sort?.order === 'asc' ? 1 : -1;
        return products.sort((a, b) => {
            const av = a[field], bv = b[field];
            return (av < bv ? -1 : av > bv ? 1 : 0) * dir;
        });
    }

    static async getFeaturedProducts(limit = 4): Promise<Product[]> {
        return this.catalog().filter(p => p.featured).slice(0, limit);
    }

    static async getProductBySlug(slug: string): Promise<Product | null> {
        return this.catalog().find(p => p.slug === slug) ?? null;
    }

    static async getCategories(): Promise<string[]> {
        return [...new Set(this.catalog().map(p => p.category))];
    }

    static async getCategoryShowcase(): Promise<{ category: string; count: number; image?: string }[]> {
        const CATEGORY_IMAGES: Record<string, string> = {
            Herbs: '/images/herbal_tea.webp',
            'Sea Moss': '/images/sea_moss_gold.webp',
            Bundles: '/images/sea_moss_purple.webp',
        };
        const counts = new Map<string, number>();
        for (const p of this.catalog()) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
        return [...counts.entries()]
            .map(([category, count]) => ({ category, count, image: CATEGORY_IMAGES[category] }))
            .sort((a, b) => b.count - a.count);
    }
}
