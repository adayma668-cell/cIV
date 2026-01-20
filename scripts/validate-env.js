#!/usr/bin/env node

/**
 * Environment Variable Validation Script
 * This script validates that all required environment variables are present
 * before building the application.
 */

// Skip validation in CI environments (GitHub Actions, etc.)
if (process.env.CI === 'true') {
  console.log('⏭️  Skipping environment validation in CI environment');
  process.exit(0);
}

const requiredEnvVars = ['DATABASE_URL', 'DIRECT_URL'];

const optionalEnvVars = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY',
];

console.log('🔍 Validating environment variables...');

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
  console.error(
    '\n📖 Please add the missing environment variables to your Vercel project:'
  );
  console.error('   1. Go to your Vercel project dashboard');
  console.error('   2. Settings → Environment Variables');
  console.error('   3. Add the missing variables');
  console.error('   4. Redeploy your application');
  process.exit(1);
} else {
  console.log('✅ All required environment variables are present!');
  process.exit(0);
}
