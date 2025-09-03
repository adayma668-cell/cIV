#!/usr/bin/env node

/**
 * Database Setup Script for cIV Ebook Form
 *
 * This script helps set up the database connection and run migrations.
 * Make sure to set up your .env file with the correct Supabase credentials first.
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up cIV Ebook Form Database...\n');

// Check if .env file exists
const envPath = path.join(process.cwd(), '.env');
if (!fs.existsSync(envPath)) {
  console.error('❌ Error: .env file not found!');
  console.log(
    '📝 Please create a .env file based on env.example and add your Supabase credentials.'
  );
  console.log('   You can copy env.example to .env and update the values.\n');
  process.exit(1);
}

try {
  console.log('📦 Generating Prisma Client...');
  execSync('npx prisma generate', { stdio: 'inherit' });

  console.log('\n🔄 Pushing database schema to Supabase...');
  execSync('npx prisma db push', { stdio: 'inherit' });

  console.log('\n✅ Database setup completed successfully!');
  console.log('\n📋 Next steps:');
  console.log('1. Verify your database schema in the Supabase dashboard');
  console.log('2. Test the form submission by running: npm run dev');
  console.log('3. Check the ebook_submissions table for new entries');
} catch (error) {
  console.error('\n❌ Database setup failed:', error.message);
  console.log('\n🔍 Troubleshooting:');
  console.log(
    '1. Check your .env file has the correct DATABASE_URL and DIRECT_URL'
  );
  console.log('2. Ensure your Supabase project is running');
  console.log('3. Verify your database credentials are correct');
  process.exit(1);
}
