# Database Setup Guide - cIV Ebook Form

This guide will help you set up the Supabase database integration with Prisma ORM for the cIV ebook form submissions.

## Prerequisites

- Node.js 18+ installed
- A Supabase account and project
- Access to the `xlm-continuous-intelligence's Org` organization on Supabase

## Step 1: Create Supabase Project

1. **Go to [Supabase Dashboard](https://supabase.com/dashboard)**
2. **Select the `xlm-continuous-intelligence's Org` organization**
3. **Create a new project**:
   - Project name: `cIV Ebook Form Database`
   - Region: `US East (N. Virginia)` (us-east-1)
   - Database password: Generate a secure password and **save it**

4. **Wait for project initialization** (usually takes 2-3 minutes)

## Step 2: Get Database Credentials

Once your project is ready, collect these values from the Supabase dashboard:

### From Settings → Database:

- **Database URL** (Direct connection)
- **Connection pooling URL** (recommended for production)

### From Settings → API:

- **Project URL**
- **Project API keys** (anon/public and service_role)

## Step 3: Configure Environment Variables

1. **Copy the example environment file**:

   ```bash
   cp env.example .env
   ```

2. **Update `.env` with your Supabase credentials**:

   ```env
   # Database Configuration (Supabase)
   # Connection pooling URL (recommended for production)
   DATABASE_URL="postgresql://postgres.your-project-ref:[YOUR-PASSWORD]@aws-0-us-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1"

   # Direct connection URL (for migrations and schema introspection)
   DIRECT_URL="postgresql://postgres:[YOUR-PASSWORD]@db.your-project-ref.supabase.co:5432/postgres"

   # Supabase Configuration
   NEXT_PUBLIC_SUPABASE_URL="https://your-project-ref.supabase.co"
   NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
   SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"

   # Security Configuration
   NEXTAUTH_SECRET="generate-a-random-32-character-string"
   NEXTAUTH_URL="http://localhost:3000"
   ```

## Step 4: Set Up Database Schema

Run the automated setup script:

```bash
npm run setup:database
```

This script will:

- Generate the Prisma client
- Push the database schema to Supabase
- Create the `ebook_submissions` table with proper indexes

### Manual Setup (Alternative)

If you prefer to run commands manually:

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Open Prisma Studio to view data (optional)
npm run db:studio
```

## Step 5: Verify Setup

1. **Check your Supabase dashboard**:
   - Go to Table Editor
   - Verify the `ebook_submissions` table exists
   - Check the table structure matches the schema

2. **Test the application**:

   ```bash
   npm run dev
   ```

   - Open http://localhost:3000
   - Click "Download E-book" in the header
   - Fill out and submit the form
   - Check the `ebook_submissions` table for the new entry

## Database Schema

The `ebook_submissions` table includes:

| Column          | Type            | Description                               |
| --------------- | --------------- | ----------------------------------------- |
| `id`            | String (CUID)   | Primary key                               |
| `full_name`     | String          | User's full name                          |
| `email`         | String (Unique) | User's email address                      |
| `phone_number`  | String?         | Optional phone number                     |
| `use_case`      | String?         | Optional use case description             |
| `ip_address`    | String?         | Client IP for security tracking           |
| `user_agent`    | String?         | Client browser info                       |
| `source`        | String          | Source of submission (default: "website") |
| `is_verified`   | Boolean         | Email verification status                 |
| `downloaded_at` | DateTime?       | When ebook was downloaded                 |
| `created_at`    | DateTime        | Submission timestamp                      |
| `updated_at`    | DateTime        | Last update timestamp                     |

## Security Features

✅ **Input Sanitization**: All inputs are sanitized using DOMPurify
✅ **Rate Limiting**: 5 submissions per IP per 15 minutes
✅ **Bot Detection**: Honeypot fields and timing analysis
✅ **Email Validation**: Blocks disposable email services
✅ **Duplicate Prevention**: Updates existing records instead of creating duplicates

## API Endpoints

- **POST** `/api/ebook-submission` - Submit form data

### Response Format:

```json
{
  "success": true,
  "message": "Thank you for your submission!",
  "downloadUrl": "https://...",
  "submissionId": "clx..."
}
```

## Troubleshooting

### Common Issues:

1. **"Environment variable not found"**
   - Ensure all required variables are set in `.env`
   - Restart the development server after updating `.env`

2. **Database connection failed**
   - Verify your DATABASE_URL and DIRECT_URL are correct
   - Check that your Supabase project is running
   - Confirm your database password is correct

3. **Prisma client errors**
   - Run `npm run db:generate` to regenerate the client
   - Delete `src/generated/prisma` and regenerate

4. **API endpoint errors**
   - Check the browser console and server logs
   - Verify environment variables are loaded
   - Test database connection with `npm run db:studio`

### Getting Help

- Check Supabase project logs in the dashboard
- Review browser console for client-side errors
- Examine server logs for API errors
- Use `npm run db:studio` to inspect database directly

## Production Deployment

Before deploying to production:

1. **Environment Variables**: Set all required environment variables in your hosting platform
2. **Database URLs**: Use connection pooling URLs for better performance
3. **Security**: Review rate limiting and validation rules
4. **Monitoring**: Set up logging and error tracking
5. **Backups**: Enable Supabase automatic backups

## Next Steps

After successful setup:

1. **Test thoroughly**: Submit test forms and verify data storage
2. **Monitor submissions**: Use Supabase dashboard to track form submissions
3. **Set up alerts**: Configure notifications for new submissions
4. **Analytics**: Consider adding analytics tracking for form performance
5. **Email integration**: Add email notifications for new submissions (optional)
