/**
 * HECTIC Intellectual Property - Copyright 2024
 * Black Moss & Herbs Platform - Database Connection
 * Uses the Neon serverless driver adapter so Prisma can run on
 * Cloudflare Workers, where the Rust query engine binary can't run.
 */
import { PrismaClient } from '@prisma/client'
import { PrismaNeon } from '@prisma/adapter-neon'
import { Pool } from '@neondatabase/serverless'

const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined
}

function createPrismaClient() {
    const url = process.env.DATABASE_URL
    if (url) {
        const adapter = new PrismaNeon(new Pool({ connectionString: url }))
        return new PrismaClient({ adapter })
    }
    // No DATABASE_URL (e.g. build-time module analysis): the plain
    // client defers any connection error to the first query instead
    // of throwing here.
    return new PrismaClient()
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
