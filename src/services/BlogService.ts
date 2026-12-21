/**
 * Blog articles live in the site itself (src/data/staticBlog.ts),
 * copied exactly from the existing article copy. No external
 * database dependency, so /blog works on Cloudflare Pages free.
 * Black's instruction, 21 Dec 2026: put the articles into the
 * site, no blockers.
 */
import { STATIC_BLOG_POSTS, type StaticBlogPost } from '@/data/staticBlog'

export class BlogService {
    static async getLatestPosts(limit = 3): Promise<StaticBlogPost[]> {
        return STATIC_BLOG_POSTS.filter((post) => post.published).slice(0, limit)
    }

    static async getPostBySlug(slug: string): Promise<StaticBlogPost | null> {
        return STATIC_BLOG_POSTS.find((post) => post.published && post.slug === slug) ?? null
    }

    static async getAllPosts(): Promise<StaticBlogPost[]> {
        return STATIC_BLOG_POSTS.filter((post) => post.published)
    }
}
