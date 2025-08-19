# Next.js SSG with Contentful and ISR

A simple Next.js application that demonstrates Static Site Generation (SSG) with Contentful CMS integration and Incremental Static Regeneration (ISR) via webhooks.

## Features

- **SSG with App Router**: Uses Next.js 14 App Router for static generation
- **Contentful Integration**: Fetches content from Contentful CMS
- **ISR**: Incremental Static Regeneration with 1-hour revalidation
- **Webhook Revalidation**: Manual revalidation triggered by Contentful webhooks

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.local.example` to `.env.local` and fill in your values:
   ```
   CONTENTFUL_SPACE_ID=your_space_id_here
   CONTENTFUL_ACCESS_TOKEN=your_access_token_here
   REVALIDATE_SECRET=your_secret_here
   ```

3. **Set up Contentful:**
   - Create a content type called "page" with fields:
     - `title` (Short text)
     - `content` (Long text)
   - Create at least one entry of this content type

4. **Run the development server:**
   ```bash
   npm run dev
   ```

## Contentful Webhook Setup

1. In your Contentful space, go to Settings → Webhooks
2. Create a new webhook with:
   - **Name**: Next.js Revalidation
   - **URL**: `https://your-domain.com/api/revalidate?secret=your_secret_here`
   - **Method**: POST
   - **Triggers**: Entry publish/unpublish/delete

## How it works

1. **SSG**: The homepage (`/`) is statically generated at build time
2. **ISR**: Pages are automatically revalidated every hour (3600 seconds)
3. **Manual Revalidation**: When content changes in Contentful, the webhook triggers immediate revalidation
4. **Fallback**: If Contentful is unavailable, shows a fallback message

## API Endpoints

- `GET /` - Homepage with Contentful content
- `POST /api/revalidate?secret=<secret>` - Webhook endpoint for revalidation

## Build and Deploy

```bash
npm run build
npm start
```

The application is ready for deployment on Vercel, Netlify, or any other Next.js-compatible platform.