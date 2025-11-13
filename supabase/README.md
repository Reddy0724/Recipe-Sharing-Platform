# Database Setup Guide

This guide will help you set up the RecipeShare database in Supabase.

## Prerequisites

- A Supabase project created at [supabase.com](https://supabase.com)
- Email authentication enabled in your Supabase project

## Step 1: Run the Migration

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor** in the left sidebar
3. Click **New Query**
4. Copy the entire contents of `supabase/migrations/001_initial_schema.sql`
5. Paste it into the SQL Editor
6. Click **Run** (or press Cmd/Ctrl + Enter)

This will create:
- `profiles` table - User profile information (id, user_name, full_name, created_at, updated_at)
- `recipes` table - Recipe data (id, created_at, user_id, title, ingredients, instructions, cooking_time, difficulty, category)
- Row Level Security (RLS) policies
- Indexes for performance
- Triggers for automatic profile creation and timestamp updates

## Step 2: Configure Environment Variables

1. Go to **Settings** → **API** in your Supabase dashboard
2. Copy your **Project URL** and **anon/public key**
3. Create a `.env.local` file in the root of your project:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

You can use `.env.local.example` as a template.

## Step 3: Verify Setup

After running the migration, you can verify the tables were created:

1. Go to **Table Editor** in Supabase
2. You should see two tables: `profiles` and `recipes`

## Database Schema Overview

### Profiles Table
- Extends Supabase Auth users
- Fields: `id`, `user_name`, `full_name`, `created_at`, `updated_at`
- Automatically created when a user signs up

### Recipes Table
- Stores recipe information
- Fields: `id`, `created_at`, `user_id`, `title`, `ingredients` (TEXT), `instructions` (TEXT), `cooking_time`, `difficulty`, `category`
- Linked to user via `user_id`

## Row Level Security (RLS)

All tables have RLS enabled with the following policies:
- **Profiles**: Viewable by everyone, updatable by owner
- **Recipes**: Viewable by everyone, editable by owner

## Next Steps

After setting up the database, you can:
1. Start implementing authentication pages
2. Create recipe CRUD operations
3. Implement search and filtering by category, difficulty, etc.

