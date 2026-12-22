import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { BlogService } from '@/services/BlogService'
import { Calendar, Clock, ArrowLeft, User, Share2 } from 'lucide-react'
import { formatDate } from '@/lib/utils'

interface Props {
    params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const post = await BlogService.getPostBySlug(params.slug)

    if (!post) return { title: 'Post Not Found' }

    return {
        title: `${post.title} - Black Moss & Herbs`,
        description: post.excerpt,
        alternates: { canonical: `https://blackmossandherbs.com/blog/${post.slug}` },
        openGraph: {
            title: `${post.title} - Black Moss & Herbs`,
            description: post.excerpt,
            url: `https://blackmossandherbs.com/blog/${post.slug}`,
            type: 'article',
            images: post.coverImage ? [post.coverImage] : []
        }
    }
}

export default async function BlogPostPage({ params }: Props) {
    const post = await BlogService.getPostBySlug(params.slug)

    if (!post) notFound()

    return (
        <article className="min-h-screen bg-earth-950 pb-20">
            {/* Hero Header */}
            <div className="relative h-[60vh] bg-earth-900 overflow-hidden">
                {post.coverImage && (
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-60"
                        style={{ backgroundImage: `url(${post.coverImage})` }}
                    />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-earth-900 via-earth-900/50 to-transparent" />

                <div className="container relative h-full flex flex-col justify-end pb-16">
                    <Link href="/blog" className="inline-flex items-center text-earth-300 hover:text-white mb-8 transition-colors">
                        <ArrowLeft className="mr-2 w-4 h-4" /> Back to Wisdom
                    </Link>

                    <div className="max-w-4xl">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="badge-secondary">{post.category}</span>
                            {post.authorPersona && (
                                <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary-900/50 text-primary-300 border border-primary-500/30 uppercase tracking-wider">
                                    {post.authorPersona.replace('_', ' ')}
                                </span>
                            )}
                        </div>
                        <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
                            {post.title}
                        </h1>
                        <div className="flex items-center gap-6 text-earth-300">
                            <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                {formatDate(post.publishedAt || post.createdAt)}
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4" />
                                5 min read
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Body */}
            <div className="container max-w-3xl -mt-10 relative z-10">
                <div className="card p-8 md:p-12 bg-earth-950 shadow-xl border border-earth-800">
                    <p className="text-xl font-serif text-white italic border-l-4 border-secondary-500 pl-6 mb-10 leading-relaxed">
                        {post.excerpt}
                    </p>

                    <div className="prose prose-lg max-w-none text-white [&_p]:text-white [&_h2]:text-white [&_figcaption]:text-earth-300">
                        {/* 
                           SAFEGUARD: In a real "Enterprise" app, use a sanitizer library like 'dompurify' 
                           before rendering HTML from DB. For now, trusting Admin input.
                        */}
                        {post.content.split(/\n\n+/).map((paragraph, i) => {
                            const inline = (post as any).inlineImages?.filter((img: any) => paragraph.startsWith(img.afterParagraphStartingWith)) || []
                            return (
                                <div key={i}>
                                    {paragraph === 'The first soak' ? (<h2 className="underline">{paragraph}</h2>) : (<p>{paragraph}</p>)}
                                    {inline.map((img: any) => (
                                        <figure key={img.src} className="my-8">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img src={img.src} alt={img.alt} loading="lazy" className="w-full rounded-2xl object-cover" />
                                            <figcaption className="mt-2 text-sm opacity-70">{img.caption}</figcaption>
                                        </figure>
                                    ))}
                                </div>
                            )
                        })}
                    </div>

                    <hr className="my-12 border-earth-800" />

                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-earth-800 rounded-full flex items-center justify-center">
                                <User className="text-earth-300" />
                            </div>
                            <div>
                                <div className="font-bold text-white">Authored by The Council</div>
                                <div className="text-sm text-earth-300">Verified Botanical Research</div>
                            </div>
                        </div>
                        <button className="flex items-center gap-2 text-earth-300 hover:text-white transition-colors">
                            <Share2 className="w-4 h-4" /> Share
                        </button>
                    </div>
                </div>
            </div>
        </article>
    )
}
