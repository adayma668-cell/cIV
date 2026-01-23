import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Create Prisma client with explicit configuration
// Note: We use lazy initialization to avoid errors during Next.js build
const createPrismaClient = (): PrismaClient => {
  // During build time, DATABASE_URL might not be available
  // We create a client that will fail at runtime if URL is missing
  // but won't break the build process
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    // Return a proxy that throws helpful errors at runtime
    // This allows build to complete but will fail if actually used without DATABASE_URL
    console.warn(
      'DATABASE_URL is not set - Prisma client will fail if database operations are attempted'
    );
  }

  return new PrismaClient({
    datasources: databaseUrl
      ? {
          db: {
            url: databaseUrl,
          },
        }
      : undefined,
    log:
      process.env.NODE_ENV === 'development'
        ? ['query', 'error', 'warn']
        : ['error'],
  });
};

// Lazy initialization - only create client when first accessed
let _prisma: PrismaClient | undefined;

export const prisma: PrismaClient = new Proxy({} as PrismaClient, {
  get(_target, prop) {
    if (!_prisma) {
      _prisma = globalForPrisma.prisma ?? createPrismaClient();
      if (process.env.NODE_ENV !== 'production') {
        globalForPrisma.prisma = _prisma;
      }
    }
    return (_prisma as unknown as Record<string | symbol, unknown>)[prop];
  },
});
