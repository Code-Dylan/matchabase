'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { verifyAdminPassword } from './actions';

const ADMIN_EMAIL = 'contactmatchabase@gmail.com';

export default function AdminLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // ✅ Get the redirect URL from query params (default to /admin/matchas)
  const redirectTo = searchParams.get('redirect') || '/admin/matchas';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // 1. Check email
      if (email.toLowerCase() !== ADMIN_EMAIL) {
        setError('Invalid admin credentials');
        setLoading(false);
        return;
      }

      // 2. Verify password securely on the server
      const isValid = await verifyAdminPassword(password);
      if (!isValid) {
        setError('Invalid admin credentials');
        setLoading(false);
        return;
      }

      // 3. Set admin session cookie
      document.cookie = 'admin_session=true; path=/; max-age=3600';

      // ✅ Redirect to the original URL (or admin dashboard)
      window.location.href = redirectTo;
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar />
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-matcha-dark text-center mb-6">Admin Access</h1>
          <p className="text-gray-600 text-center mb-6">Enter your admin credentials to access the dashboard.</p>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Admin Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-matcha focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Admin Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-matcha focus:border-transparent"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3 disabled:opacity-50"
            >
              {loading ? 'Verifying...' : 'Access Admin Panel'}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}