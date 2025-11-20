import { createBrowserClient } from '@supabase/ssr';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  const missing = [];
  if (!supabaseUrl) missing.push('NEXT_PUBLIC_SUPABASE_URL');
  if (!supabaseAnonKey) missing.push('NEXT_PUBLIC_SUPABASE_ANON_KEY');
  
  throw new Error(
    `Missing Supabase environment variables: ${missing.join(', ')}. ` +
    `Please check your .env.local file in the project root.`
  );
}

// Verify URL format
if (!supabaseUrl.startsWith('http')) {
  throw new Error(`Invalid Supabase URL format: ${supabaseUrl}. URL should start with http:// or https://`);
}

export const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey);

// Test connection on initialization (non-blocking)
if (typeof window !== 'undefined') {
  supabase.from('profiles').select('count').limit(0).then(({ error }) => {
    if (error && error.code !== 'PGRST116') {
      console.warn('Supabase connection warning:', {
        message: error.message,
        code: error.code,
        hint: 'This might indicate a connection or RLS policy issue.',
      });
    }
  }).catch((err) => {
    console.warn('Supabase connection test failed:', err);
  });
}

