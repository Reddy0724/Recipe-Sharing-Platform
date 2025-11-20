import { createClient } from './server';
import type { Recipe } from '../types/database';

/**
 * Server-side: Get all recipes
 */
export async function getAllRecipesServer() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('recipes')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Recipe[];
}

/**
 * Server-side: Get a single recipe by ID
 */
export async function getRecipeByIdServer(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('recipes')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data as Recipe;
}

