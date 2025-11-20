# Fix: "Could not find the table 'public.profiles' in the schema cache"

This error means the `profiles` table doesn't exist in your Supabase database. Follow these steps to fix it:

## Step 1: Verify Tables Exist in Supabase

1. Go to your Supabase dashboard: https://app.supabase.com
2. Select your project
3. Navigate to **Table Editor** in the left sidebar
4. Check if you see these tables:
   - `profiles`
   - `recipes`
   - `favorites`

## Step 2: Create Tables (If They Don't Exist)

If the tables are missing, you need to run the migration SQL:

1. Go to **SQL Editor** in your Supabase dashboard
2. Click **New Query**
3. Copy and paste the SQL from `supabase/migrations/001_initial_schema.sql`
4. Click **Run** (or press Cmd/Ctrl + Enter)

This will create:
- `profiles` table
- `recipes` table  
- `favorites` table
- RLS policies
- Indexes
- Triggers

## Step 3: Verify Table Creation

After running the migration:

1. Go back to **Table Editor**
2. You should now see all three tables
3. Click on `profiles` table to verify it has these columns:
   - `id` (UUID, Primary Key)
   - `user_name` (TEXT)
   - `full_name` (TEXT)
   - `created_at` (TIMESTAMP)
   - `updated_at` (TIMESTAMP)

## Step 4: Refresh Schema Cache (If Needed)

If tables exist but you still get the error:

1. In Supabase dashboard, go to **Settings** → **API**
2. Scroll down and click **Clear cache** or **Refresh schema**
3. Wait a few seconds
4. Try your app again

## Step 5: Check RLS Policies

Make sure Row Level Security (RLS) policies are set correctly:

1. Go to **Authentication** → **Policies** in Supabase
2. Or go to **Table Editor** → Select `profiles` table → **Policies** tab
3. Verify you have these policies:
   - **SELECT**: "Profiles are viewable by everyone"
   - **UPDATE**: "Users can update their own profile"
   - **INSERT**: "Users can insert their own profile"

## Quick SQL to Create Profiles Table Only

If you only need to create the profiles table quickly, run this in SQL Editor:

```sql
-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  user_name TEXT,
  full_name TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Profiles are viewable by everyone" ON profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can update their own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);
```

## Test Connection

After creating tables, visit: http://localhost:3000/test-supabase

This will verify all tables are accessible.

## Still Having Issues?

1. Check browser console for detailed error messages
2. Verify your `.env.local` has correct Supabase credentials
3. Make sure you're using the correct Supabase project
4. Try restarting your dev server after creating tables

