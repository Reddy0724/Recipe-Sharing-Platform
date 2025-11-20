'use client';

import { useAuth } from '@/app/contexts/AuthContext';
import Link from 'next/link';

export default function TestAuthPage() {
  const { user, loading } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl w-full">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Authentication Test</h1>
        
        <div className="space-y-6">
          {/* Auth Status */}
          <div className="border-b pb-4">
            <h2 className="text-xl font-semibold text-gray-700 mb-3">Current Auth Status</h2>
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-orange-600"></div>
                <span className="text-gray-600">Loading...</span>
              </div>
            ) : user ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-semibold text-green-800">Authenticated</span>
                </div>
                <div className="text-sm text-green-700 space-y-1 ml-5">
                  <p><strong>Email:</strong> {user.email}</p>
                  <p><strong>User ID:</strong> {user.id}</p>
                  <p><strong>Created:</strong> {new Date(user.created_at).toLocaleString()}</p>
                </div>
              </div>
            ) : (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="font-semibold text-yellow-800">Not Authenticated</span>
                </div>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="border-b pb-4">
            <h2 className="text-xl font-semibold text-gray-700 mb-3">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/signup"
                className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-center"
              >
                Sign Up
              </Link>
              <Link
                href="/login"
                className="px-4 py-2 bg-orange-100 text-orange-700 rounded-lg hover:bg-orange-200 transition-colors text-center"
              >
                Login
              </Link>
              {user && (
                <>
                  <Link
                    href="/profile"
                    className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-center"
                  >
                    Profile
                  </Link>
                  <Link
                    href="/"
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-center"
                  >
                    Home
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Test Checklist */}
          <div>
            <h2 className="text-xl font-semibold text-gray-700 mb-3">Test Checklist</h2>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span>Create a new account at /signup</span>
              </li>
              <li className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span>Login at /login with your credentials</span>
              </li>
              <li className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span>Verify auth status shows "Authenticated" above</span>
              </li>
              <li className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span>Visit /profile page (should be accessible)</span>
              </li>
              <li className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span>Update profile information</span>
              </li>
              <li className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span>Sign out from home page</span>
              </li>
              <li className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span>Try accessing /profile (should redirect to /login)</span>
              </li>
              <li className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span>Refresh page - auth state should persist</span>
              </li>
            </ul>
          </div>

          {/* User Metadata */}
          {user && user.user_metadata && (
            <div>
              <h2 className="text-xl font-semibold text-gray-700 mb-3">User Metadata</h2>
              <pre className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-xs overflow-auto">
                {JSON.stringify(user.user_metadata, null, 2)}
              </pre>
            </div>
          )}
        </div>

        <div className="mt-6 pt-6 border-t">
          <Link
            href="/"
            className="text-orange-600 hover:text-orange-700 font-medium"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

