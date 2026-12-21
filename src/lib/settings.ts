/**
 * Black Moss & Herbs Platform - Editable Site Settings
 *
 * Stores admin-editable front-end content (homepage hero copy, announcement bar,
 * section headings) as a single JSON row so Black Moss & Herbs can edit the site
 * without code changes. Always merges over defaults, so a missing/empty DB never
 * breaks rendering.
 */

export interface SiteSettings {
    announcementEnabled: boolean
    announcementText: string
    heroBadge: string
    heroTitleLine1: string
    heroTitleAccent: string
    heroQuote: string
    heroPrimaryCta: string
    heroSecondaryCta: string
    featuredHeading: string
    featuredAccent: string
    newsletterHeading: string
    newsletterSubtext: string
}

export const DEFAULT_SETTINGS: SiteSettings = {
    announcementEnabled: false,
    announcementText: 'Free UK shipping on orders over £50 — wildcrafted, alkaline-aligned.',
    heroBadge: 'Wildcrafted Herbal Shop',
    heroTitleLine1: 'Real Herbs.',
    heroTitleAccent: 'Real Results.',
    heroQuote:
        'Wildcrafted herbs and sea moss, sourced with care — plus honest, one-to-one guidance from people who actually use them.',
    heroPrimaryCta: 'Shop Now',
    heroSecondaryCta: 'Free Consultation',
    featuredHeading: 'Bestselling',
    featuredAccent: 'Products.',
    newsletterHeading: 'Join the',
    newsletterSubtext:
        'New products, real herbal advice, and member-only offers — straight to your inbox.',
}

const SETTINGS_KEY = 'site'

export class SettingsService {
    /** Site copy lives in code (DEFAULT_SETTINGS) — no database read. */
    static async get(): Promise<SiteSettings> {
        return DEFAULT_SETTINGS
    }

    /** Admin edits are not persisted without a database; returns merged copy. */
    static async update(partial: Partial<SiteSettings>): Promise<SiteSettings> {
        return { ...DEFAULT_SETTINGS, ...partial }
    }
}
