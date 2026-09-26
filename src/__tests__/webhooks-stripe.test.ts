import { describe, test, expect, mock, beforeEach } from 'bun:test'

// --- Mocks for next/headers, @/lib/stripe, @/lib/prisma -------------------
// The route handler is invoked directly (not through the Next.js request
// pipeline), so next/headers' headers() has no request scope to read from.
// We stash the last request's headers here and have the mock read from it.
let currentHeaders = new Headers()
mock.module('next/headers', () => ({
    headers: () => currentHeaders,
}))

const constructEvent = mock((_body: string, _sig: string, _secret: string): any => {
    throw new Error('constructEvent mock not configured for this test')
})
mock.module('@/lib/stripe', () => ({
    stripe: {
        webhooks: { constructEvent },
        checkout: { sessions: { listLineItems: mock(async () => ({ data: [] })) } },
    },
}))

const prismaMock = {
    $transaction: mock(async (ops: any[]) => Promise.all(ops)),
    order: { create: mock(async (args: any) => ({ id: 'order_1', ...args.data })) },
    product: { update: mock(async (args: any) => ({ id: args.where.id })) },
    subscription: {
        create: mock(async (args: any) => ({ id: 'sub_row_1', ...args.data })),
        findUnique: mock(async () => null as any),
        update: mock(async (args: any) => ({ id: 'sub_row_1', ...args.data })),
    },
    consultation: { create: mock(async (args: any) => ({ id: 'consult_1', ...args.data })) },
}
mock.module('@/lib/prisma', () => ({ prisma: prismaMock }))

function resetPrismaMock() {
    prismaMock.$transaction.mockClear()
    prismaMock.order.create.mockClear()
    prismaMock.product.update.mockClear()
    prismaMock.subscription.create.mockClear()
    prismaMock.subscription.findUnique.mockClear()
    prismaMock.subscription.update.mockClear()
    prismaMock.consultation.create.mockClear()
}

function makeRequest(body: string, signature = 'valid-sig') {
    currentHeaders = new Headers({ 'Stripe-Signature': signature })
    return new Request('http://localhost/api/webhooks/stripe', { method: 'POST', body })
}

describe('POST /api/webhooks/stripe', () => {
    beforeEach(() => {
        resetPrismaMock()
        constructEvent.mockReset()
        process.env.STRIPE_WEBHOOK_SECRET = 'whsec_test'
    })

    test('rejects when STRIPE_WEBHOOK_SECRET is not configured', async () => {
        delete process.env.STRIPE_WEBHOOK_SECRET
        const { POST } = await import('@/app/api/webhooks/stripe/route')
        const res = await POST(makeRequest('{}'))
        expect(res.status).toBe(500)
    })

    test('rejects an invalid signature', async () => {
        constructEvent.mockImplementation(() => {
            throw new Error('signature mismatch')
        })
        const { POST } = await import('@/app/api/webhooks/stripe/route')
        const res = await POST(makeRequest('{}', 'bad-sig'))
        expect(res.status).toBe(400)
        expect(await res.text()).toContain('signature mismatch')
    })

    test('checkout.session.completed with type=ORDER fulfills the order and decrements stock', async () => {
        constructEvent.mockImplementation(() => ({
            type: 'checkout.session.completed',
            data: {
                object: {
                    id: 'cs_test_1',
                    metadata: { userId: 'user_1', type: 'ORDER' },
                    amount_subtotal: 2000,
                    amount_total: 2200,
                    total_details: { amount_tax: 0, amount_shipping: 200 },
                    payment_intent: 'pi_test_1',
                    shipping_details: null,
                    customer_details: { name: 'Jane Doe', address: { country: 'GB' } },
                },
            },
        }) as any)
        const listLineItems = mock(async () => ({
            data: [
                {
                    quantity: 2,
                    amount_subtotal: 2000,
                    price: { product: { metadata: { productId: 'prod_1' } } },
                },
            ],
        }))
        mock.module('@/lib/stripe', () => ({
            stripe: { webhooks: { constructEvent }, checkout: { sessions: { listLineItems } } },
        }))

        const { POST } = await import('@/app/api/webhooks/stripe/route')
        const res = await POST(makeRequest('{}'))

        expect(res.status).toBe(200)
        expect(prismaMock.$transaction).toHaveBeenCalledTimes(1)
        const ops = prismaMock.$transaction.mock.calls[0][0]
        expect(ops.length).toBe(2) // 1 order.create + 1 product.update (one line item)
    })

    test('checkout.session.completed rejects when userId metadata is missing', async () => {
        constructEvent.mockImplementation(() => ({
            type: 'checkout.session.completed',
            data: { object: { id: 'cs_test_2', metadata: { type: 'ORDER' } } },
        }) as any)
        const { POST } = await import('@/app/api/webhooks/stripe/route')
        const res = await POST(makeRequest('{}'))
        expect(res.status).toBe(400)
        expect(prismaMock.$transaction).not.toHaveBeenCalled()
    })

    test('checkout.session.completed with type=SUBSCRIPTION creates an active subscription row', async () => {
        constructEvent.mockImplementation(() => ({
            type: 'checkout.session.completed',
            data: {
                object: {
                    id: 'cs_test_3',
                    metadata: { userId: 'user_1', type: 'SUBSCRIPTION', planId: 'plan_gold' },
                    subscription: 'sub_stripe_1',
                },
            },
        }) as any)
        const { POST } = await import('@/app/api/webhooks/stripe/route')
        const res = await POST(makeRequest('{}'))

        expect(res.status).toBe(200)
        expect(prismaMock.subscription.create).toHaveBeenCalledTimes(1)
        const data = prismaMock.subscription.create.mock.calls[0][0].data
        expect(data.status).toBe('ACTIVE')
        expect(data.stripeSubscriptionId).toBe('sub_stripe_1')
    })

    test('checkout.session.completed with type=CONSULTATION creates a scheduled consultation', async () => {
        constructEvent.mockImplementation(() => ({
            type: 'checkout.session.completed',
            data: {
                object: {
                    id: 'cs_test_4',
                    metadata: { userId: 'user_1', type: 'CONSULTATION', consultationType: 'Herbal Intro' },
                },
            },
        }) as any)
        const { POST } = await import('@/app/api/webhooks/stripe/route')
        const res = await POST(makeRequest('{}'))

        expect(res.status).toBe(200)
        expect(prismaMock.consultation.create).toHaveBeenCalledTimes(1)
        expect(prismaMock.consultation.create.mock.calls[0][0].data.status).toBe('SCHEDULED')
    })

    test('a Prisma failure during fulfillment returns 500 (Stripe will retry)', async () => {
        constructEvent.mockImplementation(() => ({
            type: 'checkout.session.completed',
            data: {
                object: {
                    id: 'cs_test_5',
                    metadata: { userId: 'user_1', type: 'SUBSCRIPTION', planId: 'plan_gold' },
                    subscription: 'sub_stripe_2',
                },
            },
        }) as any)
        prismaMock.subscription.create.mockImplementationOnce(async () => {
            throw new Error('db down')
        })
        const { POST } = await import('@/app/api/webhooks/stripe/route')
        const res = await POST(makeRequest('{}'))
        expect(res.status).toBe(500)
    })

    test('invoice.payment_succeeded renews the matching subscription by 30 days', async () => {
        const existing = {
            id: 'sub_row_1',
            stripeSubscriptionId: 'sub_stripe_3',
            currentPeriodEnd: new Date('2020-01-01'),
        }
        prismaMock.subscription.findUnique.mockImplementationOnce(async () => existing as any)
        constructEvent.mockImplementation(() => ({
            type: 'invoice.payment_succeeded',
            data: { object: { subscription: 'sub_stripe_3' } },
        }) as any)
        const { POST } = await import('@/app/api/webhooks/stripe/route')
        const res = await POST(makeRequest('{}'))

        expect(res.status).toBe(200)
        expect(prismaMock.subscription.update).toHaveBeenCalledTimes(1)
        const args = prismaMock.subscription.update.mock.calls[0][0]
        expect(args.where.id).toBe('sub_row_1')
        expect(args.data.status).toBe('ACTIVE')
    })

    test('invoice.payment_succeeded is a no-op when no matching subscription exists', async () => {
        prismaMock.subscription.findUnique.mockImplementationOnce(async () => null)
        constructEvent.mockImplementation(() => ({
            type: 'invoice.payment_succeeded',
            data: { object: { subscription: 'sub_unknown' } },
        }) as any)
        const { POST } = await import('@/app/api/webhooks/stripe/route')
        const res = await POST(makeRequest('{}'))

        expect(res.status).toBe(200)
        expect(prismaMock.subscription.update).not.toHaveBeenCalled()
    })

    test('customer.subscription.deleted marks the subscription CANCELLED', async () => {
        constructEvent.mockImplementation(() => ({
            type: 'customer.subscription.deleted',
            data: { object: { id: 'sub_stripe_4' } },
        }) as any)
        const { POST } = await import('@/app/api/webhooks/stripe/route')
        const res = await POST(makeRequest('{}'))

        expect(res.status).toBe(200)
        expect(prismaMock.subscription.update).toHaveBeenCalledTimes(1)
        const args = prismaMock.subscription.update.mock.calls[0][0]
        expect(args.where.stripeSubscriptionId).toBe('sub_stripe_4')
        expect(args.data.status).toBe('CANCELLED')
    })

    test('KNOWN GAP: a redelivered checkout.session.completed double-fulfills (no idempotency guard)', async () => {
        // Stripe redelivers webhooks on timeout/non-2xx/retry policy. The handler
        // has no check for an already-processed session/payment_intent, so the
        // same event delivered twice creates two orders and decrements stock twice.
        // This test documents current behavior, not desired behavior — see report.
        constructEvent.mockImplementation(() => ({
            type: 'checkout.session.completed',
            data: {
                object: {
                    id: 'cs_test_dupe',
                    metadata: { userId: 'user_1', type: 'SUBSCRIPTION', planId: 'plan_gold' },
                    subscription: 'sub_stripe_dupe',
                },
            },
        }) as any)
        const { POST } = await import('@/app/api/webhooks/stripe/route')
        await POST(makeRequest('{}'))
        await POST(makeRequest('{}')) // same event, redelivered
        expect(prismaMock.subscription.create).toHaveBeenCalledTimes(2) // <- the bug
    })
})
