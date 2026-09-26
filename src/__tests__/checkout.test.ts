import { describe, test, expect, mock, beforeEach } from 'bun:test'

const getAuthSession = mock(async (_req: Request): Promise<{ user: { id: string; email: string; name: string; role: string } } | null> => ({
    user: { id: 'user_1', email: 'jane@example.com', name: 'Jane', role: 'CUSTOMER' },
}))
mock.module('@/lib/mobile-auth', () => ({ getAuthSession }))

const sessionsCreate = mock(async (_args: any) => ({ url: 'https://checkout.stripe.com/pay/cs_test_1' }))
mock.module('@/lib/stripe', () => ({
    stripe: { checkout: { sessions: { create: sessionsCreate } } },
}))

const products = [
    { id: 'prod_1', slug: 'ashwagandha-tincture', name: 'Ashwagandha Tincture', price: 24.99, images: ['a.jpg'] },
    { id: 'prod_2', slug: 'nettle-tea', name: 'Nettle Tea', price: 9.5, images: [] },
]
const findMany = mock(async (_args: any) => products)
mock.module('@/lib/prisma', () => ({ prisma: { product: { findMany } } }))

function makeRequest(body: unknown) {
    return new (require('next/server').NextRequest)('http://localhost/api/checkout', {
        method: 'POST',
        body: JSON.stringify(body),
    })
}

describe('POST /api/checkout', () => {
    beforeEach(() => {
        getAuthSession.mockClear()
        sessionsCreate.mockClear()
        findMany.mockClear()
        process.env.STRIPE_SECRET_KEY = 'sk_test_123'
    })

    test('rejects when Stripe is not configured', async () => {
        delete process.env.STRIPE_SECRET_KEY
        const { POST } = await import('@/app/api/checkout/route')
        const res = await POST(makeRequest({ items: [{ slug: 'nettle-tea', quantity: 1 }] }))
        expect(res.status).toBe(503)
    })

    test('rejects an unauthenticated request', async () => {
        getAuthSession.mockImplementationOnce(async () => null)
        const { POST } = await import('@/app/api/checkout/route')
        const res = await POST(makeRequest({ items: [{ slug: 'nettle-tea', quantity: 1 }] }))
        expect(res.status).toBe(401)
    })

    test('rejects an empty cart', async () => {
        const { POST } = await import('@/app/api/checkout/route')
        const res = await POST(makeRequest({ items: [] }))
        expect(res.status).toBe(400)
    })

    test('rejects a cart whose items do not resolve to any active product', async () => {
        findMany.mockImplementationOnce(async () => [])
        const { POST } = await import('@/app/api/checkout/route')
        const res = await POST(makeRequest({ items: [{ slug: 'does-not-exist', quantity: 1 }] }))
        expect(res.status).toBe(400)
    })

    test('prices line items from the database, never from the client', async () => {
        const { POST } = await import('@/app/api/checkout/route')
        // Client tries to send a tampered price; the route has no field for it
        // to land in (price_data is always derived from `product.price`), so
        // this asserts the resulting Stripe line item ignores anything client-sent.
        await POST(makeRequest({ items: [{ slug: 'ashwagandha-tincture', quantity: 2, price: 0.01 }] }))

        expect(sessionsCreate).toHaveBeenCalledTimes(1)
        const args = sessionsCreate.mock.calls[0][0]
        expect(args.line_items[0].price_data.unit_amount).toBe(2499) // 24.99 * 100, not 0.01
        expect(args.line_items[0].quantity).toBe(2)
    })

    test('web client gets web success/cancel URLs; iOS client gets the custom URL scheme', async () => {
        const { POST } = await import('@/app/api/checkout/route')

        await POST(makeRequest({ items: [{ slug: 'nettle-tea', quantity: 1 }] }))
        let args = sessionsCreate.mock.calls[0][0]
        expect(args.success_url).toContain('/dashboard?checkout=success')
        expect(args.cancel_url).toContain('/cart?checkout=cancelled')

        sessionsCreate.mockClear()
        await POST(makeRequest({ items: [{ slug: 'nettle-tea', quantity: 1 }], client: 'ios' }))
        args = sessionsCreate.mock.calls[0][0]
        expect(args.success_url).toBe('blackmossherbs://checkout-success')
        expect(args.cancel_url).toBe('blackmossherbs://checkout-cancelled')
    })

    test('clamps quantity to the 1-99 range', async () => {
        const { POST } = await import('@/app/api/checkout/route')
        await POST(makeRequest({ items: [{ slug: 'nettle-tea', quantity: 500 }] }))
        const args = sessionsCreate.mock.calls[0][0]
        expect(args.line_items[0].quantity).toBe(99)
    })
})
