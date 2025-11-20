import { supabase } from './client';

/**
 * Verify that all required tables exist in Supabase
 */
export async function verifyTablesExist() {
  const results = {
    profiles: { exists: false, error: '' as string | null },
    recipes: { exists: false, error: '' as string | null },
    favorites: { exists: false, error: '' as string | null },
  };

  // Test profiles table
  try {
    const { error } = await supabase
      .from('profiles')
      .select('count')
      .limit(1);
    
    if (error) {
      results.profiles.error = error.message;
      if (error.message.includes('does not exist') || error.message.includes('schema cache')) {
        results.profiles.error = 'Table does not exist. Please run the migration SQL in Supabase.';
      }
    } else {
      results.profiles.exists = true;
    }
  } catch (err) {
    results.profiles.error = err instanceof Error ? err.message : 'Unknown error';
  }

  // Test recipes table
  try {
    const { error } = await supabase
      .from('recipes')
      .select('count')
      .limit(1);
    
    if (error) {
      results.recipes.error = error.message;
      if (error.message.includes('does not exist') || error.message.includes('schema cache')) {
        results.recipes.error = 'Table does not exist. Please run the migration SQL in Supabase.';
      }
    } else {
      results.recipes.exists = true;
    }
  } catch (err) {
    results.recipes.error = err instanceof Error ? err.message : 'Unknown error';
  }

  // Test favorites table
  try {
    const { error } = await supabase
      .from('favorites')
      .select('count')
      .limit(1);
    
    if (error) {
      results.favorites.error = error.message;
      if (error.message.includes('does not exist') || error.message.includes('schema cache')) {
        results.favorites.error = 'Table does not exist. Please run the migration SQL in Supabase.';
      }
    } else {
      results.favorites.exists = true;
    }
  } catch (err) {
    results.favorites.error = err instanceof Error ? err.message : 'Unknown error';
  }

  return results;
}

