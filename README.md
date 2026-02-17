# markitup

A beautifully minimal noir-themed bookmark manager built with Next.js 16, TypeScript, Supabase, and Tailwind CSS v4.

## Design Philosophy

**markitup** embraces a film noir aesthetic with deep blacks (#0a0a0a), charcoal cards (#1a1a1a), and muted steel blue accents (#60a5fa). The interface prioritizes elegance through restraint, featuring subtle hover effects, clean typography (Playfair Display for branding, system fonts for UI), and smooth transitions.

## Key Features

- **Noir Minimalist UI** - Elegant dark theme with electric blue accents
- **Modal Dialogs** - Smooth modal overlays with backdrop blur
- **Google OAuth Authentication** - Secure sign-in with Google accounts
- **Real-time Sync** - Instant updates across all tabs with optimistic UI
- **Auto-fetch Titles** - Automatically extract page titles from URLs
- **Clean List View** - Minimalist bookmark rows with hover actions
- **Dropdown Sort** - Four sorting options (newest/oldest/A-Z/Z-A)
- **Bulk Operations** - Multi-select with delete confirmation
- **Export to JSON** - Download bookmarks from navbar
- **Copy to Clipboard** - Instant URL copying with toast feedback
- **Edit Bookmarks** - Update URL and title with validation
- **Responsive Design** - Mobile-first with responsive units
- **Time-based Grouping** - Organize by Today, Yesterday, This Week, etc.
- **Private Data** - Row-level security ensures complete privacy

## Tech Stack

- **Framework:** Next.js 16 (App Router, React 19, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (with CSS variables)
- **Database & Auth:** Supabase (PostgreSQL, Google OAuth, Realtime)
- **Deployment:** Vercel
- **Icons:** Lucide React
- **Notifications:** React Hot Toast
- **Fonts:** Playfair Display, SF Pro Display

## Prerequisites

- Node.js 18+ and npm
- Supabase account
- Google Cloud Console account (for OAuth)
- Vercel account (for deployment)

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/shabbark/markitup.git
cd markitup
npm install
```

### 2. Supabase Setup

#### Create a Supabase Project
1. Go to [Supabase](https://supabase.com)
2. Create a new project
3. Note your project URL and anon key

#### Run SQL Schema
Go to the SQL Editor in your Supabase project and execute the `schema.sql` file, or run:

```sql
-- Create bookmarks table
create table bookmarks (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  url text not null,
  title text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table bookmarks enable row level security;

-- Policies for row-level security
create policy "Users can view own bookmarks"
  on bookmarks for select using (auth.uid() = user_id);

create policy "Users can insert own bookmarks"
  on bookmarks for insert with check (auth.uid() = user_id);

create policy "Users can delete own bookmarks"
  on bookmarks for delete using (auth.uid() = user_id);

create policy "Users can update own bookmarks"
  on bookmarks for update using (auth.uid() = user_id);

-- Enable Realtime
alter publication supabase_realtime add table bookmarks;
```

### 3. Google OAuth Setup

#### Google Cloud Console
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing one
3. Navigate to "APIs & Services" > "Credentials"
4. Click "Create Credentials" > "OAuth 2.0 Client ID"
5. Configure consent screen if needed
6. Application type: Web application
7. Add authorized redirect URI: `https://your-project-ref.supabase.co/auth/v1/callback`
8. Copy the Client ID and Client Secret

#### Supabase Configuration
1. In Supabase, go to Authentication > Providers
2. Enable Google provider
3. Paste your Google Client ID and Client Secret
4. Save changes

### 4. Environment Variables

Copy the example environment file and add your credentials:

```bash
cp .env.example .env.local
```

Then edit `.env.local` with your actual values:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Get these values from Supabase Project Settings > API.

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
markitup/
├── app/
│   ├── layout.tsx                 # Root layout with toast provider
│   ├── page.tsx                   # Landing/login page
│   ├── globals.css                # Global styles & CSS variables
│   ├── dashboard/
│   │   └── page.tsx               # Main dashboard
│   └── auth/
│       └── callback/
│           └── route.ts           # OAuth callback handler
├── components/
│   ├── AddBookmarkModal.tsx       # Modal to add bookmarks
│   ├── EditBookmarkModal.tsx      # Modal to edit bookmarks
│   ├── DeleteConfirmationModal.tsx # Delete confirmation
│   ├── BookmarkCard.tsx           # Individual bookmark display
│   ├── BulkActions.tsx            # Bulk selection controls
│   ├── FAB.tsx                    # Floating action button
│   ├── Navbar.tsx                 # Header navigation
│   ├── SearchBar.tsx              # Search input
│   └── SortControls.tsx           # Sort dropdown
├── lib/
│   ├── supabase/
│   │   ├── client.ts              # Browser Supabase client
│   │   └── server.ts              # Server Supabase client
│   ├── hooks/
│   │   ├── useBookmarks.ts        # Bookmark CRUD operations
│   │   └── useToast.ts            # Toast notifications
│   └── utils.ts                   # Helper functions
├── types/
│   └── database.types.ts          # TypeScript types
├── middleware.ts                  # Auth middleware
└── schema.sql                     # Database schema
```

## Deployment to Vercel

### Option 1: Vercel Dashboard

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Deploy!

### Option 2: Vercel CLI

```bash
npm i -g vercel
vercel login
vercel
# Follow prompts and add environment variables
vercel --prod
```

**Important:** After deployment, update the Google OAuth redirect URI in Google Cloud Console to include the Vercel domain:
```
https://your-project.vercel.app
https://your-supabase-project.supabase.co/auth/v1/callback
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
