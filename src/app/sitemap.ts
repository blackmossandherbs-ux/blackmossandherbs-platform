import { MetadataRoute } from 'next'
import { ProductService } from '@/services/ProductService'
import { BlogService } from '@/services/BlogService'

const BASE_URL = 'https://blackmossandherbs.com'

// Generated at request time so a missing DB at build time does not fail the build.
export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    // 1. Static Routes
    const routes = [
        '',
        '/shop',
        '/blog',
        '/videos',
        '/about',
        '/contact',
        '/consultations',
        '/subscriptions',
        '/membership',
        '/library',
        '/quiz',
        '/wisdom',
        '/faq',
        '/legal/privacy',
        '/legal/terms',
        '/login'
    ].map((route) => ({
        url: `${BASE_URL}${route}`,
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        priority: route === '' ? 1 : 0.8,
    }))

    const products = await ProductService.getProducts()
    const productRoutes = products.map((product) => ({
        url: `${BASE_URL}/shop/${product.slug}`,
        lastModified: product.updatedAt,
        changeFrequency: 'weekly' as const,
        priority: 0.9,
    }))
    const posts = await BlogService.getAllPosts()
    const blogRoutes = posts.map((post) => ({
        url: `${BASE_URL}/blog/${post.slug}`,
        lastModified: post.updatedAt,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }))
    return [...routes, ...productRoutes, ...blogRoutes]
}
