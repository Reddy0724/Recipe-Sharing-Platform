import { supabase } from './client';
import { createClient } from './server';
import type { Recipe, RecipeInsert, RecipeUpdate, Profile, Favorite, FavoriteInsert } from '../types/database';

// ==================== RECIPES ====================

/**
 * Get all recipes
 */
export async function getAllRecipes() {
  const { data, error } = await supabase
    .from('recipes')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Recipe[];
}

/**
 * Get a single recipe by ID
 */
export async function getRecipeById(id: string) {
  const { data, error } = await supabase
    .from('recipes')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data as Recipe;
}

/**
 * Get recipes by user ID
 */
export async function getRecipesByUserId(userId: string) {
  const { data, error } = await supabase
    .from('recipes')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Recipe[];
}

/**
 * Create a new recipe
 */
export async function createRecipe(recipe: RecipeInsert) {
  const { data, error } = await supabase
    .from('recipes')
    .insert(recipe)
    .select()
    .single();

  if (error) throw error;
  return data as Recipe;
}

/**
 * Update a recipe
 */
export async function updateRecipe(id: string, updates: RecipeUpdate) {
  const { data, error } = await supabase
    .from('recipes')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data as Recipe;
}

/**
 * Delete a recipe
 */
export async function deleteRecipe(id: string) {
  const { error } = await supabase
    .from('recipes')
    .delete()
    .eq('id', id);

  if (error) throw error;
}

/**
 * Search recipes by title, description, or cuisine
 */
export async function searchRecipes(query: string) {
  const { data, error } = await supabase
    .from('recipes')
    .select('*')
    .or(`title.ilike.%${query}%,description.ilike.%${query}%,cuisine.ilike.%${query}%`)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Recipe[];
}

// ==================== PROFILES ====================

/**
 * Get a profile by user ID
 */
export async function getProfile(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) throw error;
  return data as Profile;
}

/**
 * Update a profile
 */
export async function updateProfile(userId: string, updates: Partial<Profile>) {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .single();

  if (error) throw error;
  return data as Profile;
}

// ==================== FAVORITES ====================

/**
 * Get user's favorite recipes
 */
export async function getUserFavorites(userId: string) {
  const { data, error } = await supabase
    .from('favorites')
    .select(`
      *,
      recipes (*)
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

/**
 * Add a recipe to favorites
 */
export async function addToFavorites(favorite: FavoriteInsert) {
  const { data, error } = await supabase
    .from('favorites')
    .insert(favorite)
    .select()
    .single();

  if (error) throw error;
  return data as Favorite;
}

/**
 * Remove a recipe from favorites
 */
export async function removeFromFavorites(userId: string, recipeId: string) {
  const { error } = await supabase
    .from('favorites')
    .delete()
    .eq('user_id', userId)
    .eq('recipe_id', recipeId);

  if (error) throw error;
}

/**
 * Check if a recipe is favorited by a user
 */
export async function isRecipeFavorited(userId: string, recipeId: string) {
  const { data, error } = await supabase
    .from('favorites')
    .select('id')
    .eq('user_id', userId)
    .eq('recipe_id', recipeId)
    .single();

  if (error && error.code !== 'PGRST116') throw error; // PGRST116 = no rows returned
  return !!data;
}

// ==================== SERVER-SIDE QUERIES ====================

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

