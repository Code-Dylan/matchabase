'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Lock, ArrowRight, Leaf } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { createClient } from '@/lib/supabase/client';
import { DottedBackground } from '@/components/effects/DottedBackground';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      router.push('/');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Failed to log in. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-cream via-white to-matcha-light/20">
      <Navbar />

      <main className="flex-1 flex items-center justify-center py-12 px-4 relative overflow-hidden">
        <DottedBackground />
        
        {/* Decorative background elements */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-matcha/10 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-green-200/20 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '1s' }} />
        
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%237FB069' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />

        <div className="w-full max-w-md relative z-10">
          {/* Header */}
          <div className="text-center mb-8 animate-fadeInUp">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-matcha to-green-600 rounded-2xl mb-6 shadow-lg shadow-matcha/30">
              <Leaf className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-matcha-dark mb-3">
              Welcome Back
            </h1>
            <p className="text-xl text-gray-600">
              Sign in to continue your matcha journey
            </p>
          </div>

          {/* Login Form */}
          <div className="content-box bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl shadow-matcha/10 p-8 border border-gray-100 animate-fadeInUp" style={{ animationDelay: '100ms' }}>
            <form onSubmit={handleLogin} className="space-y-6">
              {/* Error message */}
              {error && (
                <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-xl animate-fadeInUp">
                  <p className="text-sm font-medium">{error}</p>
                </div>
              )}

              {/* Email field */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-matcha transition-colors" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl
                             focus:outline-none focus:ring-2 focus:ring-matcha focus:border-transparent
                             transition-all duration-300 bg-white
                             hover:border-matcha/30"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              {/* Password field */}
              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-matcha transition-colors" />
                  </div>
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl
                             focus:outline-none focus:ring-2 focus:ring-matcha focus:border-transparent
                             transition-all duration-300 bg-white
                             hover:border-matcha/30"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {/* Forgot password */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember"
                    type="checkbox"
                    className="h-4 w-4 text-matcha focus:ring-matcha border-gray-300 rounded"
                  />
                  <label htmlFor="remember" className="ml-2 text-sm text-gray-600">
                    Remember me
                  </label>
                </div>
                <Link
                  href="/forgot-password"
                  className="text-sm font-semibold text-matcha hover:text-matcha-dark transition-colors"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary text-lg py-4 shadow-lg hover:shadow-xl
                         disabled:opacity-50 disabled:cursor-not-allowed
                         flex items-center justify-center gap-2 group"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Sign up link */}
          <div className="mt-6 text-center animate-fadeInUp" style={{ animationDelay: '200ms' }}>
            <p className="text-gray-600">
              Don't have an account?{' '}
              <Link
                href="/signup"
                className="font-semibold text-matcha hover:text-matcha-dark transition-colors"
              >
                Sign up for free
              </Link>
            </p>
          </div>

          {/* Divider */}
          <div className="mt-8 mb-6 flex items-center animate-fadeInUp" style={{ animationDelay: '300ms' }}>
            <div className="flex-1 border-t border-gray-200"></div>
            <span className="px-4 text-sm text-gray-500">Or</span>
            <div className="flex-1 border-t border-gray-200"></div>
          </div>

          {/* Guest browsing */}
          <div className="text-center animate-fadeInUp" style={{ animationDelay: '400ms' }}>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-gray-600 hover:text-matcha-dark transition-colors font-medium"
            >
              Continue browsing as guest
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
