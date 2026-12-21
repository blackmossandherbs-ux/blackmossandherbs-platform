/** See BlogService — no external database dependency for public pages. */
export class VideoService {
    static async getLatestVideos(_limit = 1): Promise<any[]> { return []; }
    static async getAllVideos(): Promise<any[]> { return []; }
}
