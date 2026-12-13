/**
 * Black Moss & Herbs Platform - Core Product Service
 */
import { prisma } from '@/lib/prisma';

/**
 * Categories taken off sale. Products in these categories stay in the
 * database (and visible in admin) but are hidden from the shop, homepage,
 * product pages, sitemap and checkout. Remove a category from this list
 * to put it back on sale.
 *
 * Oils and Pantry: Black is not selling these right now (13 Dec 2026) —
 * listing them would be advertising products he does not currently stock.
 */
export const HIDDEN_CATEGORIES = ['Oils', 'Pantry'];

/**
 * Individual products taken off sale the same way. These four bundles
 * promise oil/pantry items inside (Batana Oil, Oregano Oil, Black Seed
 * Oil, spelt/fonio/agave), so they came down with those categories on
 * 13 Dec 2026 at Black's instruction. Remove a slug to restore it.
 */
export const HIDDEN_PRODUCT_SLUGS = [
    'hair-growth-max',
    'immune-fortress',
    'kings-kit',
    'alkaline-kitchen',
];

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
                category: { notIn: HIDDEN_CATEGORIES },
                slug: { notIn: HIDDEN_PRODUCT_SLUGS },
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
                let images = p.images;
                if ((p.slug.includes('sea-moss') || p.name.toLowerCase().includes('sea moss')) && !p.images.some(img => img.includes('gold-sea-moss-gel'))) {
                    images = ['/images/products/gold-sea-moss-gel.png', ...p.images];
                }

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
                where: { active: true, featured: true, category: { notIn: HIDDEN_CATEGORIES }, slug: { notIn: HIDDEN_PRODUCT_SLUGS } },
                take: limit,
                orderBy: { createdAt: 'desc' },
            });

            return products.map(p => {
                let images = p.images;
                if ((p.slug.includes('sea-moss') || p.name.toLowerCase().includes('sea moss')) && !p.images.some(img => img.includes('gold-sea-moss-gel'))) {
                    images = ['/images/products/gold-sea-moss-gel.png', ...p.images];
                }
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

            if (!product || !product.active || HIDDEN_CATEGORIES.includes(product.category) || HIDDEN_PRODUCT_SLUGS.includes(product.slug)) return null;

            let images = product.images;
            if ((product.slug.includes('sea-moss') || product.name.toLowerCase().includes('sea moss')) && !product.images.some(img => img.includes('gold-sea-moss-gel'))) {
                images = ['/images/products/gold-sea-moss-gel.png', ...product.images];
            }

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
                where: { active: true, category: { notIn: HIDDEN_CATEGORIES } },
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
                where: { active: true, category: { notIn: HIDDEN_CATEGORIES }, slug: { notIn: HIDDEN_PRODUCT_SLUGS } },
                _count: { _all: true },
            });

            const showcase = await Promise.all(
                grouped.map(async (g) => {
                    const sample = await prisma.product.findFirst({
                        where: { active: true, category: g.category, slug: { notIn: HIDDEN_PRODUCT_SLUGS }, images: { isEmpty: false } },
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
