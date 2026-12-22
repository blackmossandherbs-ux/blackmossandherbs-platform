import { permanentRedirect } from 'next/navigation'

interface Props {
    params: { slug: string }
}

export default function WisdomBlogRedirect({ params }: Props) {
    permanentRedirect(`/blog/${params.slug}`)
}
