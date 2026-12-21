/**
 * HECTIC Intellectual Property - Copyright 2024
 * Black Moss & Herbs Platform - Shop Catalog
 */
import Link from 'next/link'
import { Metadata } from 'next'
import ProductCard from '@/components/ProductCard'
import ShopSortSelect from '@/components/ShopSortSelect'
import { Filter } from 'lucide-react'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
    title: 'Shop - Black Moss & Herbs',
    description: 'Browse our premium selection of sea moss, herbs, and natural remedies.',
    alternates: { canonical: '/shop' },
}

import { ProductService, ProductSort } from '@/services/ProductService'

const SORT_OPTIONS: Record<string, ProductSort> = {
    newest: { field: 'createdAt', order: 'desc' },
    'price-asc': { field: 'price', order: 'asc' },
    'price-desc': { field: 'price', order: 'desc' },
    name: { field: 'name', order: 'asc' },
}

export default async function ShopPage({
    searchParams,
}: {
    searchParams: { category?: string; sort?: string }
}) {
    const activeCategory = searchParams.category
    const sortKey = searchParams.sort && SORT_OPTIONS[searchParams.sort] ? searchParams.sort : 'newest'

    const [products, categoryShowcase] = await Promise.all([
        ProductService.getProducts(
            activeCategory ? { category: activeCategory } : undefined,
            SORT_OPTIONS[sortKey]
        ),
        ProductService.getCategoryShowcase(),
    ])

    const totalCount = categoryShowcase.reduce((sum, c) => sum + c.count, 0)

    return (
        <div className="py-12">
            <div className="container">
                {/* Header */}
                <div className="mb-12">
                    <h1 className="section-title">Shop Herbal Products</h1>
                    <p className="section-subtitle">
                        Premium quality sea moss and herbs for your wellness journey.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Filters Sidebar */}
                    <aside className="lg:col-span-1">
                        <div className="card p-8 sticky top-28 border border-earth-800 bg-earth-900/40 backdrop-blur-xl rounded-[2.5rem]">
                            <div className="flex items-center gap-2 mb-8">
                                <Filter className="w-5 h-5 text-secondary-400" />
                                <h2 className="text-xl font-serif font-bold text-white">Filter by Category</h2>
                            </div>

                            <div className="space-y-2">
                                <Link
                                    href="/shop"
                                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                                        !activeCategory
                                            ? 'bg-secondary-500 text-earth-950 font-bold'
                                            : 'text-earth-400 hover:bg-white/5 hover:text-white'
                                    }`}
                                >
                                    All Products
                                    <span className="text-xs opacity-70">{totalCount}</span>
                                </Link>
                                {categoryShowcase.map(({ category, count }) => (
                                    <Link
                                        key={category}
                                        href={`/shop?category=${encodeURIComponent(category)}${sortKey !== 'newest' ? `&sort=${sortKey}` : ''}`}
                                        className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                                            activeCategory === category
                                                ? 'bg-secondary-500 text-earth-950 font-bold'
                                                : 'text-earth-200 hover:bg-white/5 hover:text-white'
                                        }`}
                                    >
                                        {category}
                                        <span className="text-xs opacity-70">{count}</span>
                                    </Link>
                                ))}
                            </div>

                            {activeCategory && (
                                <Link
                                    href="/shop"
                                    className="mt-6 block w-full py-4 text-center bg-earth-800 hover:bg-earth-700 text-white font-black text-[10px] uppercase tracking-widest rounded-xl transition-all"
                                >
                                    Reset Filters
                                </Link>
                            )}
                        </div>
                    </aside>

                    {/* Products Grid */}
                    <div className="lg:col-span-3">
                        <div className="flex items-center justify-between mb-8">
                            <p className="text-earth-300 font-mono text-xs uppercase tracking-widest">
                                <span className="text-white font-bold">{products.length}</span> {activeCategory ? `in ${activeCategory}` : 'Products'}
                            </p>
                            <ShopSortSelect currentSort={sortKey} currentCategory={activeCategory} />
                        </div>

                        {products.length === 0 ? (
                            <div className="py-20 text-center text-earth-600 font-bold uppercase text-sm tracking-[0.2em]">
                                No products found in this category.
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                                {products.map((product) => (
                                    <ProductCard
                                        key={product.id}
                                        name={product.name}
                                        slug={product.slug}
                                        price={product.price}
                                        compareAtPrice={product.compareAtPrice ?? undefined}
                                        images={product.images}
                                        category={product.category}
                                        featured={product.featured}
                                        isBundle={product.isBundle}
                                        description={product.description}
                                        stock={product.stock}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
