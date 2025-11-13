'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase/client';

export default function TestConnectionPage() {
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');
  const [tables, setTables] = useState<string[]>([]);

  useEffect(() => {
    async function testConnection() {
      try {
        // Test basic connection
        const { data, error } = await supabase.from('recipes').select('count').limit(1);
        
        if (error) {
          setStatus('error');
          setMessage(`Error: ${error.message}`);
          return;
        }

        // Test all three tables
        const [recipesResult, profilesResult, favoritesResult] = await Promise.all([
          supabase.from('recipes').select('id').limit(1),
          supabase.from('profiles').select('id').limit(1),
          supabase.from('favorites').select('id').limit(1),
        ]);

        const availableTables: string[] = [];
        if (!recipesResult.error) availableTables.push('recipes');
        if (!profilesResult.error) availableTables.push('profiles');
        if (!favoritesResult.error) availableTables.push('favorites');

        setTables(availableTables);
        setStatus('success');
        setMessage('Successfully connected to Supabase!');
      } catch (err) {
        setStatus('error');
        setMessage(`Connection failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
      }
    }

    testConnection();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Supabase Connection Test</h1>
        
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div
                className={`w-3 h-3 rounded-full ${
                  status === 'loading'
                    ? 'bg-yellow-400 animate-pulse'
                    : status === 'success'
                    ? 'bg-green-500'
                    : 'bg-red-500'
                }`}
              />
              <span className="font-semibold text-gray-700">Status</span>
            </div>
            <p className="text-gray-600 ml-5">{message || 'Testing connection...'}</p>
          </div>

          {status === 'success' && (
            <div>
              <h2 className="font-semibold text-gray-700 mb-2">Available Tables:</h2>
              <ul className="list-disc list-inside ml-5 space-y-1">
                {tables.map((table) => (
                  <li key={table} className="text-green-600">
                    ✓ {table}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {status === 'error' && (
            <div className="bg-red-50 border border-red-200 rounded p-4">
              <p className="text-red-800 text-sm">
                <strong>Tip:</strong> Make sure you've:
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Created a <code className="bg-red-100 px-1 rounded">.env.local</code> file</li>
                  <li>Added your <code className="bg-red-100 px-1 rounded">NEXT_PUBLIC_SUPABASE_URL</code></li>
                  <li>Added your <code className="bg-red-100 px-1 rounded">NEXT_PUBLIC_SUPABASE_ANON_KEY</code></li>
                  <li>Restarted your dev server</li>
                </ul>
              </p>
            </div>
          )}
        </div>

        <div className="mt-6 pt-6 border-t">
          <a
            href="/"
            className="text-orange-600 hover:text-orange-700 font-medium"
          >
            ← Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}

