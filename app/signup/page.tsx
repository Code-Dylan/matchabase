'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Lock, User, ArrowRight, Leaf, Check } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { createClient } from '@/lib/supabase/client';
import { DottedBackground } from '@/components/effects/DottedBackground';

export default function SignupPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();

      // Sign up user
      const { data: authData, error: signupError } = await supabase.auth.signUp({
        email,
        password,
      });

      if (signupError) throw signupError;
      if (!authData.user) throw new Error('Signup failed');

      // Create profile – email is stored in auth.users, not in user_profiles
      const profileData = {
        id: authData.user.id,
        username,
        display_name: username,
      };

      // Cast to any to bypass TypeScript's strict type checking
      const { error: profileError } = await supabase
        .from('user_profiles')
        .insert(profileData as any);

      if (profileError) throw profileError;

      router.push('/');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Failed to sign up. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-cream via-white to-matcha-light/20">
      <Navbar />

      <main className="flex-1 flex items-center justify-center py-12 px-4 relative overflow-hidden">
        <DottedBackground />
        
        <div className="absolute top-20 left-20 w-72 h-72 bg-matcha/10 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-green-200/20 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '1s' }} />
        
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%237FB069' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />

        <div className="w-full max-w-md relative z-10">
          <div className="text-center mb-8 animate-fadeInUp">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-matcha to-green-600 rounded-2xl mb-6 shadow-lg shadow-matcha/30">
              <Leaf className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-matcha-dark mb-3">Join Matchabase</h1>
            <p className="text-xl text-gray-600">Start your journey with the matcha community</p>
          </div>

          <div className="content-box bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6 mb-6 border border-gray-100 animate-fadeInUp" style={{ animationDelay: '50ms' }}>
            <div className="space-y-3">
              {['Review and rate matcha products','Track your favorite matchas','Join a community of enthusiasts','Contribute to the cultivar database'].map((benefit, index) => (
                <div key={benefit} className="flex items-center gap-3" style={{ animationDelay: `${index * 50}ms` }}>
                  <div className="flex-shrink-0 w-6 h-6 bg-matcha/10 rounded-full flex items-center justify-center">
                    <Check className="h-4 w-4 text-matcha" />
                  </div>
                  <p className="text-gray-700 text-sm">{benefit}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="content-box bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl shadow-matcha/10 p-8 border border-gray-100 animate-fadeInUp" style={{ animationDelay: '100ms' }}>
            <form onSubmit={handleSignup} className="space-y-5">
              {error && (
                <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-xl animate-fadeInUp">
                  <p className="text-sm font-medium">{error}</p>
                </div>
              )}

              <div>
                <label htmlFor="username" className="block text-sm font-semibold text-gray-700 mb-2">Username</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400 group-focus-within:text-matcha transition-colors" />
                  </div>
                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-matcha focus:border-transparent transition-all duration-300 bg-white hover:border-matcha/30"
                    placeholder="matchalover"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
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
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-matcha focus:border-transparent transition-all duration-300 bg-white hover:border-matcha/30"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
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
                    minLength={6}
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-matcha focus:border-transparent transition-all duration-300 bg-white hover:border-matcha/30"
                    placeholder="••••••••"
                  />
                </div>
                <p className="mt-2 text-xs text-gray-500">Must be at least 6 characters</p>
              </div>

              <div className="flex items-start">
                <input
                  id="terms"
                  type="checkbox"
                  required
                  className="mt-1 h-4 w-4 text-matcha focus:ring-matcha border-gray-300 rounded"
                />
                <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
                  I agree to the{' '}
                  <Link href="/terms-of-service" className="text-matcha hover:text-matcha-dark font-medium">Terms of Service</Link>
                  {' '}and{' '}
                  <Link href="/privacy-policy" className="text-matcha hover:text-matcha-dark font-medium">Privacy Policy</Link>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary text-lg py-4 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                    Creating account...
                  </>
                ) : (
                  <>
                    Create Account
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="mt-6 text-center animate-fadeInUp" style={{ animationDelay: '200ms' }}>
            <p className="text-gray-600">
              Already have an account?{' '}
              <Link href="/login" className="font-semibold text-matcha hover:text-matcha-dark transition-colors">Sign in</Link>
            </p>
          </div>

          <div className="mt-8 mb-6 flex items-center animate-fadeInUp" style={{ animationDelay: '300ms' }}>
            <div className="flex-1 border-t border-gray-200"></div>
            <span className="px-4 text-sm text-gray-500">Or</span>
            <div className="flex-1 border-t border-gray-200"></div>
          </div>

          <div className="text-center animate-fadeInUp" style={{ animationDelay: '400ms' }}>
            <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-matcha-dark transition-colors font-medium">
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