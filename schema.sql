-- ============================================
-- SMART BOOKMARK MANAGER - DATABASE SCHEMA
-- ============================================
-- Run this SQL in your Supabase SQL Editor

-- Create bookmarks table
create table if not exists bookmarks (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  url text not null,
  title text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table bookmarks enable row level security;

-- Drop existing policies if any (for clean setup)
drop policy if exists "Users can view own bookmarks" on bookmarks;
drop policy if exists "Users can insert own bookmarks" on bookmarks;
drop policy if exists "Users can delete own bookmarks" on bookmarks;
drop policy if exists "Users can update own bookmarks" on bookmarks;

-- Policy: Users can only see their own bookmarks
create policy "Users can view own bookmarks"
  on bookmarks for select
  using (auth.uid() = user_id);

-- Policy: Users can insert their own bookmarks
create policy "Users can insert own bookmarks"
  on bookmarks for insert
  with check (auth.uid() = user_id);

-- Policy: Users can delete their own bookmarks
create policy "Users can delete own bookmarks"
  on bookmarks for delete
  using (auth.uid() = user_id);

-- Policy: Users can update their own bookmarks  
create policy "Users can update own bookmarks"
  on bookmarks for update
  using (auth.uid() = user_id);

-- Enable Realtime for the bookmarks table
alter publication supabase_realtime add table bookmarks;

-- Optional: Create an index for faster queries
create index if not exists bookmarks_user_id_idx on bookmarks(user_id);
create index if not exists bookmarks_created_at_idx on bookmarks(created_at desc);

-- Verify the setup
select 'Setup complete! Your bookmarks table is ready.' as status;
