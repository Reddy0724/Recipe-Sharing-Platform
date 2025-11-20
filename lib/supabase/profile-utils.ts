import { supabase } from './client';
import type { Profile } from '../types/database';

/**
 * Verify profile connection to Supabase
 */
export async function verifyProfileConnection(userId: string): Promise<{
  connected: boolean;
  profileExists: boolean;
  error?: string;
  profile?: Profile;
}> {
  try {
    // Test basic connection
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        // Profile doesn't exist
        return {
          connected: true,
          profileExists: false,
          error: 'Profile does not exist',
        };
      }
      return {
        connected: false,
        profileExists: false,
        error: error.message,
      };
    }

    return {
      connected: true,
      profileExists: true,
      profile: data as Profile,
    };
  } catch (err) {
    return {
      connected: false,
      profileExists: false,
      error: err instanceof Error ? err.message : 'Unknown error',
    };
  }
}

/**
 * Ensure profile exists - create if it doesn't
 */
export async function ensureProfileExists(
  userId: string,
  initialData?: { user_name?: string | null; full_name?: string | null; bio?: string | null }
): Promise<Profile> {
  const verification = await verifyProfileConnection(userId);

  if (verification.connected && verification.profileExists && verification.profile) {
    return verification.profile;
  }

  // Create profile if it doesn't exist
  const { data, error } = await supabase
    .from('profiles')
    .insert({
      id: userId,
      user_name: initialData?.user_name || null,
      full_name: initialData?.full_name || null,
      bio: initialData?.bio || null,
    })
    .select()
    .single();

  if (error) {
    console.error('Profile creation error details:', {
      message: error.message,
      code: error.code,
      details: error.details,
      hint: error.hint,
      userId,
    });
    throw new Error(`Failed to create profile: ${error.message || error.code || 'Unknown error'}`);
  }

  if (!data) {
    throw new Error('Profile creation returned no data');
  }

  return data as Profile;
}


