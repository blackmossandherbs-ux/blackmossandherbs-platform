/**
 * HECTIC Intellectual Property - Copyright 2024
 * Black Moss & Herbs Platform - Database Connection
 * Uses the Neon serverless driver adapter so Prisma can run on
 * Cloudflare Workers, where the Rust query engine binary can't run.
 * Imports the WASM entry (@prisma/client/wasm): its engine runs as
 * WebAssembly with a no-op platform check (no fs access). The plain
 * entry would start the Rust engine binary, whose bootstrap calls
 * fs.readdir — not implemented in Workers. The /edge entry is NOT
 * used: in Prisma 5.20 it only serves Data Proxy and refuses the
 * adapter outright.
 */
import { PrismaClient } from '@prisma/client/wasm'
import { PrismaNeon } from '@prisma/adapter-neon'
import { Pool, neonConfig } from '@neondatabase/serverless'

// Route ordinary queries over HTTPS fetch instead of a pooled
// WebSocket. Neon free-tier compute scales to zero when idle and
// closes pooled sockets; a warm Worker isolate then hands the next
// visitor a dead connection ("Connection closed" error page,
// seen live 13 Dec 2026). Fetch queries wake the compute cleanly
// each time. Transactions still use the pool's WebSocket.
neonConfig.poolQueryViaFetch = true

const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined
}

function createPrismaClient() {
    const url = process.env.DATABASE_URL
    if (url) {
        // max: 1 — every Worker isolate holds its own pool, and the
        // Neon pooled endpoint already pools server-side. One socket
        // per isolate (for transactions) avoids exhausting Neon's
        // connection limit across many isolates.
        const adapter = new PrismaNeon(new Pool({ connectionString: url, max: 1 }))
        return new PrismaClient({ adapter })
    }
    // No DATABASE_URL (e.g. build-time module analysis): the plain
    // client defers any connection error to the first query instead
    // of throwing here.
    return new PrismaClient()
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
