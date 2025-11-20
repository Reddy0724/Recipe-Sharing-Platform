'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/app/contexts/AuthContext';
import { signOut } from '@/lib/auth/auth';
import { getProfile, updateProfile, createProfile } from '@/lib/supabase/queries';
import { ensureProfileExists } from '@/lib/supabase/profile-utils';
import type { Profile } from '@/lib/types/database';

export default function ProfilePage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  
  const [userName, setUserName] = useState('');
  const [fullName, setFullName] = useState('');
  const [bio, setBio] = useState('');

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
      return;
    }

    if (user) {
      loadProfile();
    }
  }, [user, authLoading, router]);

  const loadProfile = async () => {
    if (!user) return;
    
    try {
      // Try to get existing profile, or create if it doesn't exist
      let profileData: Profile;
      try {
        profileData = await getProfile(user.id);
      } catch (err: any) {
        // Log detailed error information
        console.error('Profile fetch error details:', {
          message: err?.message,
          code: err?.code,
          name: err?.name,
          stack: err?.stack,
          userId: user.id,
        });
        
        // If profile doesn't exist, create it
        if (
          err?.code === 'PGRST116' || 
          err?.message?.includes('No rows') || 
          err?.message?.includes('not found') ||
          err?.message?.includes('Profile not found')
        ) {
          console.log('Profile not found, creating new profile...');
          try {
            profileData = await ensureProfileExists(user.id);
          } catch (createErr: any) {
            console.error('Profile creation error:', {
              message: createErr?.message,
              code: createErr?.code,
              details: createErr?.details,
            });
            throw new Error(`Failed to create profile: ${createErr?.message || 'Unknown error'}`);
          }
        } else {
          // Re-throw with better error message
          throw new Error(
            err?.message || `Failed to load profile: ${err?.code || 'Unknown error'}`
          );
        }
      }
      
      setProfile(profileData);
      setUserName(profileData.user_name || '');
      setFullName(profileData.full_name || '');
      setBio((profileData as any).bio || '');
      setError(''); // Clear any previous errors
    } catch (err: any) {
      // Extract meaningful error message
      let errorMessage = 'Failed to load profile';
      
      if (err instanceof Error) {
        errorMessage = err.message;
      } else if (typeof err === 'string') {
        errorMessage = err;
      } else if (err?.message) {
        errorMessage = err.message;
      } else if (err?.code) {
        errorMessage = `Error code: ${err.code}`;
      }
      
      setError(errorMessage);
      
      // Log full error details for debugging
      console.error('Profile load error details:', {
        error: err,
        message: errorMessage,
        type: typeof err,
        keys: err ? Object.keys(err) : [],
        stringified: JSON.stringify(err, Object.getOwnPropertyNames(err)),
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setError('');
    setSuccess(false);
    setSaving(true);

    try {
      // If profile doesn't exist, create it; otherwise update it
      if (!profile) {
        const newProfile = await createProfile(user.id, {
          user_name: userName || null,
          full_name: fullName || null,
          bio: bio || null,
        });
        setProfile(newProfile);
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      } else {
        const updated = await updateProfile(user.id, {
          user_name: userName || null,
          full_name: fullName || null,
          bio: bio || null,
        } as any);
        setProfile(updated);
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      }
    } catch (err: any) {
      setError(err instanceof Error ? err.message : 'Failed to save profile');
      console.error('Profile save error:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      router.push('/');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to sign out');
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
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
            <Link href="/dashboard" className="text-2xl font-bold text-orange-600">RecipeShare</Link>
            <nav className="flex items-center gap-4">
              <Link href="/dashboard" className="px-4 py-2 text-gray-700 hover:text-orange-600 transition-colors">
                Dashboard
              </Link>
              <button
                onClick={handleSignOut}
                className="px-4 py-2 text-gray-700 hover:text-orange-600 transition-colors"
              >
                Sign Out
              </button>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Profile Settings</h1>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
              Profile updated successfully!
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={user.email || ''}
                disabled
                className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500 cursor-not-allowed"
              />
              <p className="mt-1 text-sm text-gray-500">Email cannot be changed</p>
            </div>

            <div>
              <label htmlFor="userName" className="block text-sm font-medium text-gray-700 mb-2">
                Username
              </label>
              <input
                type="text"
                id="userName"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                placeholder="Enter your username"
              />
            </div>

            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-2">
                Bio
              </label>
              <textarea
                id="bio"
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500 resize-none"
                placeholder="Tell us about yourself..."
                maxLength={500}
              />
              <p className="mt-1 text-sm text-gray-500">{bio.length}/500 characters</p>
            </div>

            <div className="flex items-center justify-between pt-4">
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

