import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import DOMPurify from 'isomorphic-dompurify';
import validator from 'validator';

// Rate limiting store (in production, use Redis or similar)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

// Input validation schema
const submissionSchema = z.object({
  fullName: z
    .string()
    .min(2, 'Full name must be at least 2 characters')
    .max(100, 'Full name must be less than 100 characters')
    .regex(/^[a-zA-Z\s\-'\.]+$/, 'Invalid characters in name'),
  email: z
    .string()
    .email('Invalid email address')
    .max(254, 'Email address is too long')
    .refine(email => validator.isEmail(email), 'Invalid email format'),
  phoneNumber: z
    .string()
    .optional()
    .refine(phone => {
      if (!phone || phone.trim() === '') return true;
      // More lenient phone validation - just check for reasonable format
      const cleanPhone = phone.replace(/[^\d+\-\s\(\)]/g, '');
      return cleanPhone.length >= 7 && cleanPhone.length <= 20;
    }, 'Invalid phone number format'),
  useCase: z
    .string()
    .optional()
    .refine(useCase => {
      if (!useCase || useCase.trim() === '') return true;
      return useCase.length <= 1000;
    }, 'Use case is too long'),
  // Honeypot field for bot detection
  website: z.string().optional(),
});

// Security utility functions
const sanitizeInput = (input: string): string => {
  return DOMPurify.sanitize(input.trim(), {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: [],
    FORBID_TAGS: ['script', 'object', 'embed', 'base', 'link'],
  });
};

const isValidEmail = (email: string): boolean => {
  // Check against disposable email domains
  const disposableDomains = [
    '10minutemail.com',
    'tempmail.org',
    'guerrillamail.com',
    'mailinator.com',
    'throwaway.email',
  ];

  const domain = email.split('@')[1]?.toLowerCase();
  return !disposableDomains.includes(domain);
};

const checkRateLimit = (ip: string): boolean => {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000; // 15 minutes
  const maxAttempts = 5;

  const record = rateLimitStore.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitStore.set(ip, { count: 1, resetTime: now + windowMs });
    return true;
  }

  if (record.count >= maxAttempts) {
    return false;
  }

  record.count++;
  return true;
};

const getClientIP = (request: NextRequest): string => {
  const forwarded = request.headers.get('x-forwarded-for');
  const real = request.headers.get('x-real-ip');

  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }

  if (real) {
    return real.trim();
  }

  return 'unknown';
};

// Helper function to create response with CORS headers

const createCORSResponse = (
  data: Record<string, unknown>,
  status: number = 200
) => {
  const response = NextResponse.json(data, { status });

  // Add CORS headers
  response.headers.set('Access-Control-Allow-Origin', '*');
  response.headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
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

export async function POST(request: NextRequest) {
  try {
    // Runtime environment variable check
    if (!process.env.DATABASE_URL) {
      console.error('CRITICAL: DATABASE_URL environment variable is not set');
      return createCORSResponse(
        {
          error: 'Database configuration error. Please contact support.',
          debug:
            process.env.NODE_ENV === 'development'
              ? 'DATABASE_URL not found'
              : undefined,
        },
        500
      );
    }

    // Get client information for security
    const clientIP = getClientIP(request);
    const userAgent = request.headers.get('user-agent') || 'unknown';

    // Check rate limiting
    if (!checkRateLimit(clientIP)) {
      return createCORSResponse(
        { error: 'Too many requests. Please try again later.' },
        429
      );
    }

    // Parse and validate request body
    const body = await request.json();

    // Honeypot check - if website field is filled, it's likely a bot
    if (body.website && body.website.trim() !== '') {
      return createCORSResponse({ error: 'Invalid submission detected.' }, 400);
    }

    // Validate input data
    const validatedData = submissionSchema.parse(body);

    // Sanitize all string inputs
    const sanitizedData = {
      fullName: sanitizeInput(validatedData.fullName),
      email: sanitizeInput(validatedData.email.toLowerCase()),
      phoneNumber: validatedData.phoneNumber
        ? sanitizeInput(validatedData.phoneNumber)
        : null,
      useCase: validatedData.useCase
        ? sanitizeInput(validatedData.useCase)
        : null,
    };

    // Additional email validation
    if (!isValidEmail(sanitizedData.email)) {
      return createCORSResponse(
        { error: 'Please provide a valid business email address.' },
        400
      );
    }

    // Check for existing submission with same email
    const existingSubmission = await prisma.ebookSubmission.findUnique({
      where: { email: sanitizedData.email },
    });

    if (existingSubmission) {
      // Update existing record with new information but don't create duplicate
      await prisma.ebookSubmission.update({
        where: { email: sanitizedData.email },
        data: {
          fullName: sanitizedData.fullName,
          phoneNumber: sanitizedData.phoneNumber,
          useCase: sanitizedData.useCase,
          ipAddress: clientIP,
          userAgent: userAgent,
          updatedAt: new Date(),
        },
      });

      return NextResponse.json({
        success: true,
        message: 'Information updated successfully.',
        downloadUrl:
          'https://cdn.prod.website-files.com/6772727ca500299a8b9f1021/68ed05743d4163849e5ee8f6_cIV%20e-book%20Version%202.pdf',
        isExisting: true,
      });
    }

    // Create new submission record
    const submission = await prisma.ebookSubmission.create({
      data: {
        fullName: sanitizedData.fullName,
        email: sanitizedData.email,
        phoneNumber: sanitizedData.phoneNumber,
        useCase: sanitizedData.useCase,
        ipAddress: clientIP,
        userAgent: userAgent,
        source: 'website',
      },
    });

    // Log successful submission only in development
    if (process.env.NODE_ENV === 'development') {
      console.log(
        `New ebook submission: ${submission.id} - ${sanitizedData.email}`
      );
    }

    return createCORSResponse({
      success: true,
      message: 'Thank you for your submission!',
      downloadUrl:
        'https://cdn.prod.website-files.com/6772727ca500299a8b9f0feb/6883658d557a124398b44f28_cIV%20e-book%20Version%202.pdf',
      submissionId: submission.id,
      isExisting: !!existingSubmission,
    });
  } catch (error) {
    // Enhanced error logging for debugging
    const errorInfo = {
      message: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
      name: error instanceof Error ? error.name : 'UnknownError',
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV,
      hasDatabase: !!process.env.DATABASE_URL,
      hasPrisma: !!prisma,
    };

    // Log errors in development and production for debugging
    console.error('Ebook submission error:', errorInfo);

    // TODO: In production, send to error monitoring service (e.g., Sentry)

    // Handle Zod validation errors
    if (error instanceof z.ZodError) {
      return createCORSResponse(
        {
          error: 'Invalid form data.',
          details: error.issues.map(err => ({
            field: err.path.join('.'),
            message: err.message,
          })),
        },
        400
      );
    }

    // Handle Prisma unique constraint errors
    if (error instanceof Error && error.message.includes('Unique constraint')) {
      return createCORSResponse(
        { error: 'An account with this email already exists.' },
        409
      );
    }

    // Generic error response
    return createCORSResponse(
      { error: 'An unexpected error occurred. Please try again.' },
      500
    );
  }
}

// Handle other HTTP methods
export async function GET() {
  return createCORSResponse({ error: 'Method not allowed' }, 405);
}
