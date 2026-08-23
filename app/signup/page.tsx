'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Lock, User, ArrowRight, Check } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { PinkBlobs } from '@/components/ui/PinkBlobs';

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

      const { data: authData, error: signupError } = await supabase.auth.signUp({
        email,
        password,
      });

      if (signupError) throw signupError;
      if (!authData.user) throw new Error('Signup failed');

      const profileData = {
        id: authData.user.id,
        username,
        display_name: username,
      };

      const { error: profileError } = await supabase
        .from('user_profiles')
        .upsert(profileData as any, { onConflict: 'id' });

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
    <div className="min-h-screen flex flex-col bg-transparent">
      <main className="flex-1 flex items-center justify-center py-12 px-4 relative overflow-hidden">
        {/* Dotted background */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%237FB069' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />

        <div className="w-full max-w-md relative z-10">
          <div className="text-center mb-8 animate-fadeInUp">
            {/* White heading – no leaf icon */}
            <h1 className="text-4xl font-bold text-white mb-3">Join Matchabase</h1>
            <p className="text-xl text-white/80">Start your journey with the matcha community</p>
          </div>

          {/* Beige-Pink Card with Pink Blobs */}
          <div
            className="relative rounded-3xl shadow-2xl border border-white/10 overflow-hidden isolate"
            style={{
              background: 'linear-gradient(145deg, #fdfaf5, #f5ede4)',
            }}
          >
            <PinkBlobs />
            <div className="relative z-10 p-8">
              <div className="space-y-3 mb-6">
                {['Review and rate matcha products','Track your favorite matchas','Join a community of enthusiasts','Contribute to the cultivar database'].map((benefit, index) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-matcha/20 rounded-full flex items-center justify-center">
                      <Check className="h-4 w-4 text-matcha" />
                    </div>
                    <p className="text-gray-800 text-sm">{benefit}</p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSignup} className="space-y-5">
                {error && (
                  <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-xl animate-fadeInUp">
                    <p className="text-sm font-medium">{error}</p>
                  </div>
                )}

                <div>
                  <label htmlFor="username" className="block text-sm font-semibold text-gray-800 mb-2">Username *</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-gray-500 group-focus-within:text-matcha transition-colors" />
                    </div>
                    <input
                      id="username"
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-matcha focus:border-transparent transition-all duration-300 bg-white text-gray-800 placeholder-gray-500 hover:border-gray-400"
                      placeholder="matchalover"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-800 mb-2">Email Address *</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-500 group-focus-within:text-matcha transition-colors" />
                    </div>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-matcha focus:border-transparent transition-all duration-300 bg-white text-gray-800 placeholder-gray-500 hover:border-gray-400"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-semibold text-gray-800 mb-2">Password *</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-500 group-focus-within:text-matcha transition-colors" />
                    </div>
                    <input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={6}
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-matcha focus:border-transparent transition-all duration-300 bg-white text-gray-800 placeholder-gray-500 hover:border-gray-400"
                      placeholder="••••••••"
                    />
                  </div>
                  <p className="mt-2 text-xs text-gray-600">Must be at least 6 characters</p>
                </div>

                <div className="flex items-start">
                  <input
                    id="terms"
                    type="checkbox"
                    required
                    className="mt-1 h-4 w-4 text-matcha focus:ring-matcha border-gray-300 rounded"
                  />
                  <label htmlFor="terms" className="ml-2 text-sm text-gray-700">
                    I agree to the{' '}
                    <Link href="/terms-of-service" className="text-matcha-dark hover:text-matcha transition-colors font-medium">
                      Terms of Service
                    </Link>
                    {' '}and{' '}
                    <Link href="/privacy-policy" className="text-matcha-dark hover:text-matcha transition-colors font-medium">
                      Privacy Policy
                    </Link>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
                  style={{ background: 'var(--matcha-dark)', border: 'none' }}
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent inline-block mr-2" />
                      Creating account...
                    </>
                  ) : (
                    <>
                      Create Account
                      <ArrowRight className="h-5 w-5 inline-block ml-2 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-gray-700">
                  Already have an account?{' '}
                  <Link href="/login" className="font-semibold text-matcha-dark hover:text-matcha transition-colors">
                    Sign in
                  </Link>
                </p>
              </div>

              <div className="mt-8 mb-6 flex items-center">
                <div className="flex-1 border-t border-gray-300/50" />
                <span className="px-4 text-sm text-gray-600">Or</span>
                <div className="flex-1 border-t border-gray-300/50" />
              </div>

              <div className="text-center">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 text-gray-700 hover:text-matcha-dark transition-colors font-medium"
                >
                  Continue browsing as guest
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}