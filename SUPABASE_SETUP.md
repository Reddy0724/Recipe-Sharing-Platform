# Supabase Setup Guide

This guide will walk you through setting up Supabase in your RecipeShare project.

## Step 1: Get Your Supabase Credentials

1. Go to your Supabase project dashboard: https://app.supabase.com
2. Select your project
3. Navigate to **Settings** → **API** (in the left sidebar)
4. You'll find two important values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon/public key** (a long JWT token)

## Step 2: Create Environment Variables File

1. In your project root directory, create a file named `.env.local`
2. Add the following content:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

3. Replace `your_project_url_here` with your actual Project URL
4. Replace `your_anon_key_here` with your actual anon/public key

**Important:** 
- Never commit `.env.local` to git (it's already in `.gitignore`)
- The `NEXT_PUBLIC_` prefix makes these variables available in the browser

## Step 3: Verify Your Setup

1. Make sure your database tables are created:
   - `profiles` (id, user_name, full_name, created_at, updated_at)
   - `recipes` (id, user_id, title, description, ingredients, steps, image_url, cooking_time, difficulty, cuisine, created_at)
   - `favorites` (id, user_id, recipe_id, created_at)

2. Verify Row Level Security (RLS) is enabled on all tables
3. Check that you have policies set up for:
   - Profiles: viewable by everyone, updatable by owner
   - Recipes: viewable by everyone, editable by owner
   - Favorites: viewable/editable by owner

## Step 4: Test the Connection

After setting up environment variables, you can test the connection by running:

```bash
npm run dev
```

The app should start without errors. If you see errors about missing Supabase variables, double-check your `.env.local` file.

## Next Steps

Once setup is complete, you can:
1. Implement authentication pages (login/signup)
2. Create recipe CRUD operations
3. Add favorites functionality
4. Implement search and filtering

## Troubleshooting

**Error: "Missing Supabase environment variables"**
- Make sure `.env.local` exists in the project root
- Verify the variable names start with `NEXT_PUBLIC_`
- Restart your dev server after creating/updating `.env.local`

**Error: "Invalid API key"**
- Double-check you're using the **anon/public** key, not the service_role key
- Make sure there are no extra spaces in your `.env.local` file

**Connection issues:**
- Verify your Supabase project is active
- Check that your Project URL is correct
- Ensure your internet connection is working

