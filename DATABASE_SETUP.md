# Database Setup Instructions

## Quick Start

1. **Run the SQL Migration**
   - Open your Supabase project dashboard
   - Go to **SQL Editor**
   - Copy and paste the contents of `supabase/migrations/001_initial_schema.sql`
   - Click **Run**

2. **Set Environment Variables**
   - Create a `.env.local` file in the project root
   - Add your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   ```
   - Get these values from: **Settings** → **API** in your Supabase dashboard

3. **Verify Setup**
   - Check **Table Editor** in Supabase - you should see `profiles` and `recipes` tables

For detailed instructions, see `supabase/README.md`.

