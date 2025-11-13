# Quick Start Guide - Supabase Setup

## ✅ What's Already Done

1. ✅ Supabase client libraries installed (`@supabase/supabase-js`, `@supabase/ssr`)
2. ✅ Client configuration files created (`lib/supabase/client.ts`, `lib/supabase/server.ts`)
3. ✅ TypeScript types updated to match your database schema
4. ✅ Helper query functions created (`lib/supabase/queries.ts`)
5. ✅ Connection test page created (`/test-connection`)

## 🚀 Setup Steps

### Step 1: Get Your Supabase Credentials

1. Go to https://app.supabase.com
2. Select your project
3. Go to **Settings** → **API**
4. Copy:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **anon/public key** (long JWT token)

### Step 2: Create Environment Variables

1. In your project root, create `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

2. Replace the placeholders with your actual values
3. **Important:** Restart your dev server after creating/updating `.env.local`

### Step 3: Test the Connection

1. Start your dev server:
```bash
npm run dev
```

2. Visit: http://localhost:3000/test-connection

3. You should see:
   - ✅ Green status indicator
   - ✅ "Successfully connected to Supabase!"
   - ✅ List of available tables (recipes, profiles, favorites)

## 📁 Project Structure

```
lib/
  supabase/
    client.ts          # Browser client (for client components)
    server.ts          # Server client (for server components/API routes)
    queries.ts         # Helper functions for database operations
  types/
    database.ts        # TypeScript types for your database
```

## 🔧 Using Supabase in Your Code

### In Client Components

```typescript
'use client';
import { supabase } from '@/lib/supabase/client';
import { getAllRecipes } from '@/lib/supabase/queries';

// Direct usage
const { data } = await supabase.from('recipes').select('*');

// Or use helper functions
const recipes = await getAllRecipes();
```

### In Server Components

```typescript
import { createClient } from '@/lib/supabase/server';
import { getAllRecipesServer } from '@/lib/supabase/queries';

// Use server-side client
const supabase = await createClient();
const { data } = await supabase.from('recipes').select('*');

// Or use helper functions
const recipes = await getAllRecipesServer();
```

## 📚 Available Helper Functions

### Recipes
- `getAllRecipes()` - Get all recipes
- `getRecipeById(id)` - Get single recipe
- `getRecipesByUserId(userId)` - Get user's recipes
- `createRecipe(recipe)` - Create new recipe
- `updateRecipe(id, updates)` - Update recipe
- `deleteRecipe(id)` - Delete recipe
- `searchRecipes(query)` - Search recipes

### Profiles
- `getProfile(userId)` - Get user profile
- `updateProfile(userId, updates)` - Update profile

### Favorites
- `getUserFavorites(userId)` - Get user's favorites
- `addToFavorites(favorite)` - Add to favorites
- `removeFromFavorites(userId, recipeId)` - Remove from favorites
- `isRecipeFavorited(userId, recipeId)` - Check if favorited

## 🎯 Next Steps

1. ✅ Test connection at `/test-connection`
2. Create authentication pages (login/signup)
3. Build recipe listing page
4. Create recipe detail page
5. Implement recipe creation form
6. Add favorites functionality

## 🐛 Troubleshooting

**"Missing Supabase environment variables" error:**
- Check `.env.local` exists in project root
- Verify variable names start with `NEXT_PUBLIC_`
- Restart dev server

**Connection test fails:**
- Verify your Supabase project is active
- Check Project URL is correct (no trailing slash)
- Ensure anon key is correct (not service_role key)
- Verify RLS policies allow public read access for testing

