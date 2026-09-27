'use client'

import { useRouter } from 'next/navigation'

const SORT_LABELS: Record<string, string> = {
    newest: 'Sort by: Newest',
    'price-asc': 'Price: Low to High',
    'price-desc': 'Price: High to Low',
    name: 'Name: A to Z',
}

export default function ShopSortSelect({
    currentSort,
    currentCategory,
}: {
    currentSort: string
    currentCategory?: string
}) {
    const router = useRouter()

    return (
        <select
            value={currentSort}
            onChange={(e) => {
                const params = new URLSearchParams()
                if (currentCategory) params.set('category', currentCategory)
                if (e.target.value !== 'newest') params.set('sort', e.target.value)
                const qs = params.toString()
                router.push(qs ? `/shop?${qs}` : '/shop')
            }}
            className="bg-earth-900 border border-earth-800 text-white rounded-xl px-4 py-2 text-xs font-bold outline-none focus:border-primary-500"
        >
            {Object.entries(SORT_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
            ))}
        </select>
    )
}
