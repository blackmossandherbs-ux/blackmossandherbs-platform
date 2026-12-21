/**
 * Blog posts were stored in the external database. Per Black's
 * instruction (21 Dec 2026) the public site no longer depends on it,
 * so these return empty until the articles are moved into the site
 * itself. Pages already render a "coming soon" state for no posts.
 */
export class BlogService {
    static async getLatestPosts(_limit = 3): Promise<any[]> { return []; }
    static async getPostBySlug(_slug: string): Promise<any | null> { return null; }
    static async getAllPosts(): Promise<any[]> { return []; }
}
