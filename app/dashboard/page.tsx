'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/app/contexts/AuthContext';
import { getAllRecipes } from '@/lib/supabase/queries';
import { getProfile } from '@/lib/supabase/queries';
import type { Recipe } from '@/lib/types/database';
import type { Profile } from '@/lib/types/database';

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [profiles, setProfiles] = useState<Record<string, Profile>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
      return;
    }

    if (user) {
      loadRecipes();
    }
  }, [user, authLoading, router]);

  const loadRecipes = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const allRecipes = await getAllRecipes();
      
      // Filter out recipes created by the current user
      const otherUsersRecipes = allRecipes.filter(recipe => recipe.user_id !== user.id);
      setRecipes(otherUsersRecipes);

      // Load profiles for all recipe creators
      const userIds = [...new Set(otherUsersRecipes.map(r => r.user_id))];
      const profilesMap: Record<string, Profile> = {};
      
      for (const userId of userIds) {
        try {
          const profile = await getProfile(userId);
          profilesMap[userId] = profile;
        } catch (err) {
          // Profile might not exist, continue
          console.error(`Failed to load profile for ${userId}:`, err);
        }
      }
      
      setProfiles(profilesMap);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load recipes');
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Header */}
      <header className="border-b border-orange-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="text-2xl font-bold text-orange-600">RecipeShare</Link>
            <nav className="flex items-center gap-4">
              <Link href="/recipes" className="px-4 py-2 text-gray-700 hover:text-orange-600 transition-colors">
                My Recipes
              </Link>
              <Link href="/profile" className="px-4 py-2 text-gray-700 hover:text-orange-600 transition-colors">
                Profile
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Discover recipes shared by our community</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {recipes.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No recipes yet</h3>
            <p className="text-gray-600 mb-6">
              Be the first to share a recipe with the community!
            </p>
            <Link
              href="/recipes/new"
              className="inline-block px-6 py-3 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 transition-colors"
            >
              Create Your First Recipe
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes.map((recipe) => {
              const profile = profiles[recipe.user_id];
              const ingredients = Array.isArray(recipe.ingredients) 
                ? recipe.ingredients 
                : typeof recipe.ingredients === 'string' 
                ? JSON.parse(recipe.ingredients || '[]')
                : [];
              const steps = Array.isArray(recipe.steps)
                ? recipe.steps
                : typeof recipe.steps === 'string'
                ? JSON.parse(recipe.steps || '[]')
                : [];

              return (
                <Link
                  key={recipe.id}
                  href={`/recipes/${recipe.id}`}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
                >
                  {recipe.image_url ? (
                    <img
                      src={recipe.image_url}
                      alt={recipe.title}
                      className="w-full h-48 object-cover"
                    />
                  ) : (
                    <div className="h-48 bg-gradient-to-br from-orange-200 to-orange-300"></div>
                  )}
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      {recipe.cuisine && (
                        <span className="text-sm text-orange-600 font-medium">{recipe.cuisine}</span>
                      )}
                      {recipe.cooking_time && (
                        <span className="text-sm text-gray-500">{recipe.cooking_time} min</span>
                      )}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
                      {recipe.title}
                    </h3>
                    {recipe.description && (
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {recipe.description}
                      </p>
                    )}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-orange-200 flex items-center justify-center">
                          <span className="text-xs font-semibold text-orange-700">
                            {profile?.user_name?.[0]?.toUpperCase() || profile?.full_name?.[0]?.toUpperCase() || '?'}
                          </span>
                        </div>
                        <span className="text-sm text-gray-600">
                          {profile?.user_name || profile?.full_name || 'Anonymous'}
                        </span>
                      </div>
                      {recipe.difficulty && (
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          recipe.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                          recipe.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {recipe.difficulty}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

