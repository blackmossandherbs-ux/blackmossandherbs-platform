import { describe, test, expect, mock, beforeEach } from 'bun:test'

const getAuthSession = mock(async (_req: Request): Promise<{ user: { id: string; email: string; name: string; role: string } } | null> => ({
    user: { id: 'user_1', email: 'jane@example.com', name: 'Jane', role: 'CUSTOMER' },
}))
mock.module('@/lib/mobile-auth', () => ({ getAuthSession }))

const findUnique = mock(async () => ({ id: 'user_1', password: null as string | null }))
const del = mock(async (_args: any) => ({ id: 'user_1' }))
mock.module('@/lib/prisma', () => ({
    prisma: { user: { findUnique, delete: del } },
}))

// Real bcrypt so the "wrong password" / "correct password" assertions mean something.
const bcrypt = require('bcryptjs')

function makeRequest(body: unknown) {
    return new (require('next/server').NextRequest)('http://localhost/api/user/profile', {
        method: 'DELETE',
        body: JSON.stringify(body),
    })
}

describe('DELETE /api/user/profile (account deletion)', () => {
    beforeEach(() => {
        getAuthSession.mockClear()
        findUnique.mockClear()
        del.mockClear()
    })

    test('rejects an unauthenticated request', async () => {
        getAuthSession.mockImplementationOnce(async () => null)
        const { DELETE } = await import('@/app/api/user/profile/route')
        const res = await DELETE(makeRequest({ password: 'whatever' }))
        expect(res.status).toBe(401)
        expect(del).not.toHaveBeenCalled()
    })

    test('rejects deletion with no password when the account has one set', async () => {
        const hash = await bcrypt.hash('correct-password', 4)
        findUnique.mockImplementationOnce(async () => ({ id: 'user_1', password: hash }))
        const { DELETE } = await import('@/app/api/user/profile/route')
        const res = await DELETE(makeRequest({}))
        expect(res.status).toBe(400)
        expect(del).not.toHaveBeenCalled()
    })

    test('rejects deletion with the wrong password', async () => {
        const hash = await bcrypt.hash('correct-password', 4)
        findUnique.mockImplementationOnce(async () => ({ id: 'user_1', password: hash }))
        const { DELETE } = await import('@/app/api/user/profile/route')
        const res = await DELETE(makeRequest({ password: 'wrong-password' }))
        expect(res.status).toBe(400)
        expect(del).not.toHaveBeenCalled()
    })

    test('deletes the account with the correct password', async () => {
        const hash = await bcrypt.hash('correct-password', 4)
        findUnique.mockImplementationOnce(async () => ({ id: 'user_1', password: hash }))
        const { DELETE } = await import('@/app/api/user/profile/route')
        const res = await DELETE(makeRequest({ password: 'correct-password' }))
        expect(res.status).toBe(200)
        expect(del).toHaveBeenCalledTimes(1)
        expect(del.mock.calls[0][0].where.id).toBe('user_1')
    })

    test('OAuth-only account (no password set) deletes without a password prompt', async () => {
        findUnique.mockImplementationOnce(async () => ({ id: 'user_1', password: null }))
        const { DELETE } = await import('@/app/api/user/profile/route')
        const res = await DELETE(makeRequest({}))
        expect(res.status).toBe(200)
        expect(del).toHaveBeenCalledTimes(1)
    })
})
