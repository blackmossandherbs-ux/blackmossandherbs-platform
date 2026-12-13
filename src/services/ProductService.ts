/**
 * Black Moss & Herbs Platform - Core Product Service
 */
import { prisma } from '@/lib/prisma';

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
     * Fetch all products with filtering and sorting
     */
    static async getProducts(filters?: ProductFilters, sort?: ProductSort): Promise<Product[]> {
        try {
            if (filters?.category && HIDDEN_CATEGORIES.includes(filters.category)) {
                return [];
            }

            const where: any = {
                active: true,
                ...OFF_SALE_EXCLUSIONS,
            };

            if (filters?.category && filters.category !== 'All Products') {
                where.category = filters.category;
            }

            if (filters?.featured !== undefined) {
                where.featured = filters.featured;
            }

            if (filters?.minPrice !== undefined || filters?.maxPrice !== undefined) {
                where.price = {
                    gte: filters?.minPrice,
                    lte: filters?.maxPrice,
                };
            }

            const orderBy: any = {};
            if (sort) {
                orderBy[sort.field] = sort.order;
            } else {
                orderBy.createdAt = 'desc';
            }

            const products = await prisma.product.findMany({
                where,
                orderBy,
            });

            return products.map(p => {
                const images = withProductImages(p);

                return {
                    ...p,
                    price: Number(p.price),
                    compareAtPrice: p.compareAtPrice ? Number(p.compareAtPrice) : undefined,
                    // Inject visual authority images if missing/placeholder
                    images: images,
                    isBundle: p.isBundle,
                    therapeuticGoals: p.therapeuticGoals,
                };
            }) as Product[];
        } catch (error) {
            console.error('[ProductService.getProducts] FAILURE:', error);
            throw new Error('INDUSTRIAL_CATALOG_FAILURE: Could not retrieve product list.');
        }
    }

    /**
     * Get featured products for the home page
     */
    static async getFeaturedProducts(limit = 4): Promise<Product[]> {
        try {
            const products = await prisma.product.findMany({
                where: { active: true, featured: true, ...OFF_SALE_EXCLUSIONS },
                take: limit,
                orderBy: { createdAt: 'desc' },
            });

            return products.map(p => {
                const images = withProductImages(p);
                return {
                    ...p,
                    price: Number(p.price),
                    compareAtPrice: p.compareAtPrice ? Number(p.compareAtPrice) : undefined,
                    images: images,
                };
            }) as Product[];
        } catch (error) {
            console.error('[ProductService.getFeaturedProducts] FAILURE:', error);
            return [];
        }
    }

    /**
     * Get a single product by slug
     */
    static async getProductBySlug(slug: string): Promise<Product | null> {
        try {
            const product = await prisma.product.findUnique({
                where: { slug },
            });

            if (!product || !product.active || isOffSale(product)) return null;

            const images = withProductImages(product);

            return {
                ...product,
                price: Number(product.price),
                compareAtPrice: product.compareAtPrice ? Number(product.compareAtPrice) : undefined,
                images: images,
            } as Product;
        } catch (error) {
            console.error(`[ProductService.getProductBySlug] FAILURE for slug ${slug}:`, error);
            return null;
        }
    }

    /**
     * Get all unique categories
     */
    static async getCategories(): Promise<string[]> {
        try {
            const products = await prisma.product.findMany({
                where: { active: true, ...OFF_SALE_EXCLUSIONS },
                select: { category: true },
                distinct: ['category'],
            });
            return products.map(p => p.category);
        } catch (error) {
            console.error('[ProductService.getCategories] FAILURE:', error);
            return [];
        }
    }

    /**
     * Get each active category with its product count and a representative
     * image, for shoppable category grids (e.g. the homepage "Shop by
     * Category" section).
     */
    static async getCategoryShowcase(): Promise<{ category: string; count: number; image?: string }[]> {
        // One distinct, representative photo per category. Without this,
        // the showcase fell back to the first product image in each
        // category, so Herbs and Pantry both showed the same powder-bowl
        // photo and the tiles looked blank while lazy images loaded.
        const CATEGORY_IMAGES: Record<string, string> = {
            Herbs: '/images/herbal_tea.webp',
            'Sea Moss': '/images/sea_moss_gold.webp',
            Supplements: '/images/herbal_capsules.webp',
            Bundles: '/images/sea_moss_purple.webp',
            Pantry: '/images/herbal_powder.webp',
            Oils: '/images/herbal_oil.webp',
        };
        try {
            const grouped = await prisma.product.groupBy({
                by: ['category'],
                where: { active: true, ...OFF_SALE_EXCLUSIONS },
                _count: { _all: true },
            });

            const showcase = await Promise.all(
                grouped.map(async (g) => {
                    const sample = await prisma.product.findFirst({
                        where: { active: true, ...OFF_SALE_EXCLUSIONS, category: g.category, images: { isEmpty: false } },
                        select: { images: true },
                        orderBy: { featured: 'desc' },
                    });
                    return {
                        category: g.category,
                        count: g._count._all,
                        image: CATEGORY_IMAGES[g.category] ?? sample?.images?.[0],
                    };
                })
            );

            return showcase.sort((a, b) => b.count - a.count);
        } catch (error) {
            console.error('[ProductService.getCategoryShowcase] FAILURE:', error);
            return [];
        }
    }
}
