'use client';

import { useEffect, useState } from 'react';
import { testSupabaseConnection } from '@/lib/supabase/connection-test';
import { verifyTablesExist } from '@/lib/supabase/verify-tables';
import Link from 'next/link';

export default function TestSupabasePage() {
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function runTest() {
      const testResults = await testSupabaseConnection();
      const tableResults = await verifyTablesExist();
      
      // Merge table verification results
      testResults.details.tables = tableResults;
      
      // Add specific error messages for missing tables
      if (!tableResults.profiles.exists && tableResults.profiles.error) {
        testResults.errors.push(`Profiles table: ${tableResults.profiles.error}`);
      }
      if (!tableResults.recipes.exists && tableResults.recipes.error) {
        testResults.errors.push(`Recipes table: ${tableResults.recipes.error}`);
      }
      if (!tableResults.favorites.exists && tableResults.favorites.error) {
        testResults.errors.push(`Favorites table: ${tableResults.favorites.error}`);
      }
      
      setResults(testResults);
      setLoading(false);
    }
    runTest();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Testing Supabase connection...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Supabase Connection Test</h1>

          {/* Overall Status */}
          <div className={`mb-6 p-4 rounded-lg ${results?.connected ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
            <div className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded-full ${results?.connected ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <span className="font-semibold text-lg">
                {results?.connected ? '✓ Connected to Supabase' : '✗ Connection Failed'}
              </span>
            </div>
          </div>

          {/* Table Status */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-700 mb-3">Table Access</h2>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="font-medium">Profiles Table</span>
                <span className={results?.tables?.profiles ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'}>
                  {results?.tables?.profiles ? '✓ Accessible' : '✗ Not Accessible'}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="font-medium">Recipes Table</span>
                <span className={results?.tables?.recipes ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'}>
                  {results?.tables?.recipes ? '✓ Accessible' : '✗ Not Accessible'}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="font-medium">Favorites Table</span>
                <span className={results?.tables?.favorites ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'}>
                  {results?.tables?.favorites ? '✓ Accessible' : '✗ Not Accessible'}
                </span>
              </div>
            </div>
          </div>

          {/* Environment Variables */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-700 mb-3">Environment Variables</h2>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="font-medium">NEXT_PUBLIC_SUPABASE_URL</span>
                <span className={results?.details?.env?.hasUrl ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'}>
                  {results?.details?.env?.hasUrl ? `✓ Set (${results?.details?.env?.urlLength} chars)` : '✗ Missing'}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="font-medium">NEXT_PUBLIC_SUPABASE_ANON_KEY</span>
                <span className={results?.details?.env?.hasKey ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'}>
                  {results?.details?.env?.hasKey ? `✓ Set (${results?.details?.env?.keyLength} chars)` : '✗ Missing'}
                </span>
              </div>
            </div>
          </div>

          {/* Auth Status */}
          {results?.details?.auth && (
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-700 mb-3">Authentication</h2>
              <div className={`p-3 rounded ${results?.details?.auth?.connected ? 'bg-green-50 border border-green-200' : 'bg-yellow-50 border border-yellow-200'}`}>
                <p className="text-sm">
                  {results?.details?.auth?.connected 
                    ? `✓ Auth connected${results?.details?.auth?.user ? ` (User: ${results?.details?.auth?.user?.email})` : ' (No user logged in)'}`
                    : `✗ Auth error: ${results?.details?.auth?.error || 'Unknown error'}`
                  }
                </p>
              </div>
            </div>
          )}

          {/* Errors */}
          {results?.errors && results.errors.length > 0 && (
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-red-700 mb-3">Errors</h2>
              <div className="space-y-2">
                {results.errors.map((error: string, index: number) => (
                  <div key={index} className="p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
                    {error}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Missing Tables Warning */}
          {results?.details?.tables && (
            (!results.details.tables.profiles.exists || 
             !results.details.tables.recipes.exists || 
             !results.details.tables.favorites.exists) && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <h3 className="font-semibold text-red-900 mb-2">⚠️ Tables Missing in Supabase</h3>
                <p className="text-sm text-red-800 mb-3">
                  One or more tables are missing. You need to create them in your Supabase database.
                </p>
                <div className="space-y-2 mb-3">
                  {!results.details.tables.profiles.exists && (
                    <div className="text-sm text-red-700">
                      ✗ <strong>profiles</strong> table is missing
                    </div>
                  )}
                  {!results.details.tables.recipes.exists && (
                    <div className="text-sm text-red-700">
                      ✗ <strong>recipes</strong> table is missing
                    </div>
                  )}
                  {!results.details.tables.favorites.exists && (
                    <div className="text-sm text-red-700">
                      ✗ <strong>favorites</strong> table is missing
                    </div>
                  )}
                </div>
                <div className="bg-white p-3 rounded border border-red-300">
                  <p className="text-sm font-semibold text-red-900 mb-2">Quick Fix:</p>
                  <ol className="list-decimal list-inside space-y-1 text-xs text-red-800">
                    <li>Go to your Supabase dashboard: <a href="https://app.supabase.com" target="_blank" className="underline">app.supabase.com</a></li>
                    <li>Navigate to <strong>SQL Editor</strong></li>
                    <li>Copy the SQL from <code className="bg-red-100 px-1 rounded">supabase/migrations/001_initial_schema.sql</code></li>
                    <li>Paste and click <strong>Run</strong></li>
                    <li>Refresh this page to verify</li>
                  </ol>
                </div>
              </div>
            )
          )}

          {/* Instructions */}
          {!results?.connected && (
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">Troubleshooting Steps:</h3>
              <ol className="list-decimal list-inside space-y-1 text-sm text-blue-800">
                <li>Check that <code className="bg-blue-100 px-1 rounded">.env.local</code> exists in the project root</li>
                <li>Verify <code className="bg-blue-100 px-1 rounded">NEXT_PUBLIC_SUPABASE_URL</code> is set correctly</li>
                <li>Verify <code className="bg-blue-100 px-1 rounded">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> is set correctly</li>
                <li>Restart your dev server after changing environment variables</li>
                <li>Check that your Supabase project is active</li>
                <li>Verify tables exist in your Supabase dashboard</li>
                <li>Check RLS policies allow public read access for testing</li>
              </ol>
            </div>
          )}

          <div className="mt-6 pt-6 border-t">
            <Link href="/" className="text-orange-600 hover:text-orange-700 font-medium">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

