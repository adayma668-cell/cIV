#!/usr/bin/env node

/**
 * Environment Variable Validation Script
 * This script validates that all required environment variables are present
 * before building the application.
 *
 * In CI environments (GitHub Actions), database URLs are optional during build
 * since Next.js doesn't need database connection at build time - only at runtime.
 */

// Check if we're in a CI build environment
const isCIBuild =
  process.env.CI === 'true' || process.env.GITHUB_ACTIONS === 'true';

// Runtime-only variables (not needed for build in CI)
const runtimeOnlyVars = ['DATABASE_URL', 'DIRECT_URL'];

// Required for all environments (including CI build)
const requiredEnvVars = [];

const optionalEnvVars = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  // Database URLs are optional during CI build, required at runtime
  ...(isCIBuild ? runtimeOnlyVars : []),
];

// In non-CI environments (local dev, Vercel production), require database URLs
if (!isCIBuild) {
  requiredEnvVars.push(...runtimeOnlyVars);
}

console.log('🔍 Validating environment variables...');
if (isCIBuild) {
  console.log('ℹ️  CI Build detected - skipping database URL validation');
}

let hasErrors = false;

// Check required environment variables
console.log('\n📋 Required Environment Variables:');
requiredEnvVars.forEach(varName => {
  const value = process.env[varName];
  if (!value) {
    console.error(`❌ ${varName}: MISSING`);
    hasErrors = true;
  } else {
    console.log(`✅ ${varName}: SET (${value.substring(0, 20)}...)`);
  }
});

// Check optional environment variables
console.log('\n📋 Optional Environment Variables:');
optionalEnvVars.forEach(varName => {
  const value = process.env[varName];
  if (!value) {
    console.warn(`⚠️  ${varName}: NOT SET`);
  } else {
    console.log(`✅ ${varName}: SET (${value.substring(0, 20)}...)`);
  }
});

// Validate DATABASE_URL format
if (process.env.DATABASE_URL) {
  const dbUrl = process.env.DATABASE_URL;
  if (!dbUrl.startsWith('postgresql://')) {
    console.error('❌ DATABASE_URL must start with "postgresql://"');
    hasErrors = true;
  }

  if (!dbUrl.includes('pgbouncer=true')) {
    console.warn(
      '⚠️  DATABASE_URL should include "pgbouncer=true" for Vercel deployment'
    );
  }
}

console.log('\n' + '='.repeat(50));

if (hasErrors) {
  console.error(
    '💥 Environment validation failed! Missing required variables.'
  );
  if (isCIBuild) {
    console.error(
      '\n📖 For CI builds, ensure required public environment variables are set in GitHub Secrets.'
    );
    console.error(
      '   Database URLs (DATABASE_URL, DIRECT_URL) are only required at runtime.'
    );
  } else {
    console.error(
      '\n📖 Please add the missing environment variables to your project:'
    );
    console.error('   - For local development: Add to .env file');
    console.error('   - For Vercel deployment:');
    console.error('     1. Go to your Vercel project dashboard');
    console.error('     2. Settings → Environment Variables');
    console.error('     3. Add the missing variables');
    console.error('     4. Redeploy your application');
  }
  process.exit(1);
} else {
  if (isCIBuild) {
    console.log('✅ CI build validation passed!');
    console.log(
      'ℹ️  Note: Database URLs will be validated at runtime in production.'
    );
  } else {
    console.log('✅ All required environment variables are present!');
  }
  process.exit(0);
}
