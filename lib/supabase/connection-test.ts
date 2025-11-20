import { supabase } from './client';

/**
 * Test Supabase connection and verify tables are accessible
 */
export async function testSupabaseConnection() {
  const results = {
    connected: false,
    tables: {
      profiles: false,
      recipes: false,
      favorites: false,
    },
    errors: [] as string[],
    details: {} as Record<string, any>,
  };

  try {
    // Test 1: Basic connection - try to query profiles table
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('count')
        .limit(1);

      if (error) {
        results.errors.push(`Profiles table error: ${error.message}`);
      } else {
        results.tables.profiles = true;
        results.connected = true;
      }
    } catch (err) {
      results.errors.push(`Profiles connection failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
    }

    // Test 2: Recipes table
    try {
      const { data, error } = await supabase
        .from('recipes')
        .select('count')
        .limit(1);

      if (error) {
        results.errors.push(`Recipes table error: ${error.message}`);
      } else {
        results.tables.recipes = true;
      }
    } catch (err) {
      results.errors.push(`Recipes connection failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
    }

    // Test 3: Favorites table
    try {
      const { data, error } = await supabase
        .from('favorites')
        .select('count')
        .limit(1);

      if (error) {
        results.errors.push(`Favorites table error: ${error.message}`);
      } else {
        results.tables.favorites = true;
      }
    } catch (err) {
      results.errors.push(`Favorites connection failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
    }

    // Test 4: Auth connection
    try {
      const { data: { user }, error } = await supabase.auth.getUser();
      results.details.auth = {
        connected: !error,
        user: user ? { id: user.id, email: user.email } : null,
        error: error?.message,
      };
    } catch (err) {
      results.errors.push(`Auth connection failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
    }

    // Test 5: Check environment variables
    results.details.env = {
      hasUrl: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
      hasKey: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      urlLength: process.env.NEXT_PUBLIC_SUPABASE_URL?.length || 0,
      keyLength: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.length || 0,
    };

  } catch (err) {
    results.errors.push(`Connection test failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
  }

  return results;
}

