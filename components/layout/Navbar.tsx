'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { User, LogOut, Settings, Heart, Bookmark } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [username, setUsername] = useState<string | null>(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === '/') return pathname === path;
    return pathname.startsWith(path);
  };

  useEffect(() => {
    const supabase = createClient();
    
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
      if (user) {
        supabase
          .from('user_profiles')
          .select('display_name, username')
          .eq('id', user.id)
          .single()
          .then(({ data }) => {
            if (data) {
              const profile = data as any;
              setDisplayName(profile.display_name || profile.username);
              setUsername(profile.username);
            }
          });
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        supabase
          .from('user_profiles')
          .select('display_name, username')
          .eq('id', session.user.id)
          .single()
          .then(({ data }) => {
            if (data) {
              const profile = data as any;
              setDisplayName(profile.display_name || profile.username);
              setUsername(profile.username);
            }
          });
      } else {
        setDisplayName(null);
        setUsername(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  }

  return (
    // ✅ Non‑sticky header – scrolls away with the page
    <nav className="z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <div className="container-custom">
        <div className="flex items-center justify-between h-24 py-2">
          <Link href="/" className="flex items-center gap-4 group">
            <div className="flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
              <Image
                src="/logo.png"
                alt="Matchabase Logo"
                width={80}
                height={80}
                className="object-contain"
                priority
              />
            </div>
            <span className="text-2xl font-bold text-matcha-dark group-hover:text-matcha transition-colors">
              Matchabase
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/matchas"
              className={`font-medium transition-colors ${
                isActive('/matchas') ? 'text-matcha' : 'text-gray-700 hover:text-matcha'
              }`}
            >
              Browse
            </Link>
            <Link
              href="/cultivars"
              className={`font-medium transition-colors ${
                isActive('/cultivars') ? 'text-matcha' : 'text-gray-700 hover:text-matcha'
              }`}
            >
              Cultivars
            </Link>
            <Link
              href="/matchas/add"
              className={`font-medium transition-colors ${
                isActive('/matchas/add') ? 'text-matcha' : 'text-gray-700 hover:text-matcha'
              }`}
            >
              Add Matcha
            </Link>

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="w-8 h-8 bg-matcha rounded-full flex items-center justify-center text-white font-semibold">
                    {displayName ? displayName.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <span className="font-medium text-gray-700">
                    {displayName || 'User'}
                  </span>
                </button>

                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
                    {username && (
                      <Link
                        href={`/users/${username}`}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 transition-colors"
                        onClick={() => setShowDropdown(false)}
                      >
                        <User className="h-4 w-4 text-gray-600" />
                        <span>Profile</span>
                      </Link>
                    )}
                    <Link
                      href="/wishlist"
                      className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 transition-colors"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Heart className="h-4 w-4 text-gray-600" />
                      <span>Wishlist</span>
                    </Link>
                    <Link
                      href="/collection"
                      className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 transition-colors"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Bookmark className="h-4 w-4 text-gray-600" />
                      <span>Collection</span>
                    </Link>
                    <Link
                      href="/settings"
                      className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 transition-colors"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Settings className="h-4 w-4 text-gray-600" />
                      <span>Settings</span>
                    </Link>
                    <hr className="my-2 border-gray-200" />
                    <button
                      onClick={() => {
                        setShowDropdown(false);
                        handleLogout();
                      }}
                      className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-100 transition-colors text-red-600"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/login" className="font-medium text-gray-700 hover:text-matcha transition-colors">
                  Login
                </Link>
                <Link href="/signup" className="btn-primary px-4 py-2">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Menu */}
          <div className="md:hidden flex items-center gap-2">
            {user ? (
              <Link href={`/users/${username}`}>
                <div className="w-8 h-8 bg-matcha rounded-full flex items-center justify-center text-white font-semibold">
                  {displayName ? displayName.charAt(0).toUpperCase() : 'U'}
                </div>
              </Link>
            ) : (
              <Link href="/login" className="btn-primary px-4 py-2 text-sm">
                Login
              </Link>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 shadow-lg py-4 px-4">
            <div className="flex flex-col space-y-4">
              <Link href="/matchas" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-matcha transition-colors">
                Browse
              </Link>
              <Link href="/cultivars" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-matcha transition-colors">
                Cultivars
              </Link>
              <Link href="/matchas/add" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-matcha transition-colors">
                Add Matcha
              </Link>
              {user ? (
                <>
                  <Link href={`/users/${username}`} onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-matcha transition-colors">
                    Profile
                  </Link>
                  <Link href="/wishlist" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-matcha transition-colors">
                    Wishlist
                  </Link>
                  <Link href="/collection" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-matcha transition-colors">
                    Collection
                  </Link>
                  <Link href="/settings" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-matcha transition-colors">
                    Settings
                  </Link>
                  <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="text-red-600 text-left hover:text-red-700 transition-colors">
                    Logout
                  </button>
                </>
              ) : (
                <Link href="/signup" onClick={() => setMobileMenuOpen(false)} className="btn-primary text-center">
                  Sign Up
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}