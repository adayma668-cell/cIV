import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// Helper function to create response with CORS headers
const createCORSResponse = (
  data: Record<string, unknown>,
  status: number = 200
) => {
  const response = NextResponse.json(data, { status });

  // Add CORS headers
  response.headers.set('Access-Control-Allow-Origin', '*');
  response.headers.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
  response.headers.set(
    'Access-Control-Allow-Headers',
    'Content-Type, Authorization'
  );
  response.headers.set('Access-Control-Max-Age', '86400');

  return response;
};

// Handle OPTIONS request for CORS preflight
export async function OPTIONS() {
  return createCORSResponse({}, 200);
}

export async function GET() {
  try {
    // Check environment variables
    const envCheck = {
      NODE_ENV: process.env.NODE_ENV,
      DATABASE_URL: process.env.DATABASE_URL ? 'SET' : 'MISSING',
      DIRECT_URL: process.env.DIRECT_URL ? 'SET' : 'MISSING',
      NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL
        ? 'SET'
        : 'MISSING',
      NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
        ? 'SET'
        : 'MISSING',
    };

    // Test database connection
    let dbStatus = 'DISCONNECTED';
    let dbError = null;

    try {
      await prisma.$connect();
      // Try a simple query
      await prisma.$queryRaw`SELECT 1`;
      dbStatus = 'CONNECTED';
    } catch (error) {
      dbError = error instanceof Error ? error.message : 'Unknown error';
    } finally {
      await prisma.$disconnect();
    }

    return createCORSResponse({
      status: 'API Working',
      timestamp: new Date().toISOString(),
      environment: envCheck,
      database: {
        status: dbStatus,
        error: dbError,
      },
      prisma: {
        version: process.env.npm_package_dependencies_prisma || 'Unknown',
        clientGenerated: !!prisma,
      },
    });
  } catch (error) {
    return createCORSResponse(
      {
        error: 'Debug endpoint failed',
        message: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined,
      },
      500
    );
  }
}
