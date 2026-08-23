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
    <nav className="navbar-beige z-50 sticky top-0">
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 group logo-glow">
            <div className="flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo.png"
                alt="Matchabase Logo"
                width={50}
                height={50}
                className="object-contain"
                style={{ width: 'auto', height: 'auto' }}
                priority
              />
            </div>
            <span className="text-xl font-bold text-matcha-dark group-hover:text-sakura transition-colors duration-500">
              Matchabase
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link 
              href="/matchas" 
              className={`font-medium transition-colors ${
                isActive('/matchas') 
                  ? 'text-sakura' 
                  : 'text-matcha-dark hover:text-matcha'
              }`}
            >
              Browse
            </Link>
            <Link 
              href="/cultivars" 
              className={`font-medium transition-colors ${
                isActive('/cultivars') 
                  ? 'text-sakura' 
                  : 'text-matcha-dark hover:text-matcha'
              }`}
            >
              Cultivars
            </Link>
            <Link 
              href="/matchas/add" 
              className={`font-medium transition-colors ${
                isActive('/matchas/add') 
                  ? 'text-sakura' 
                  : 'text-matcha-dark hover:text-matcha'
              }`}
            >
              Add Matcha
            </Link>

            {user ? (
              <div className="relative">
                <button 
                  onClick={() => setShowDropdown(!showDropdown)} 
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-matcha-dark/5 transition-colors"
                >
                  {/* Profile Icon – Dark Green Circle with Beige-Pink Letter */}
                  <div className="w-8 h-8 bg-matcha-dark rounded-full flex items-center justify-center font-semibold text-sm text-sakura">
                    {displayName ? displayName.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <span className="font-medium text-matcha-dark/80">{displayName || 'User'}</span>
                </button>
                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-matcha-dark/95 backdrop-blur-xl rounded-xl border border-matcha/30 shadow-2xl py-2">
                    {username && (
                      <Link 
                        href={`/users/${username}`} 
                        className="flex items-center gap-2 px-4 py-2 text-beige/80 hover:text-beige hover:bg-white/10 transition-colors"
                        onClick={() => setShowDropdown(false)}
                      >
                        <User className="h-4 w-4" /><span>Profile</span>
                      </Link>
                    )}
                    <Link 
                      href="/wishlist" 
                      className="flex items-center gap-2 px-4 py-2 text-beige/80 hover:text-beige hover:bg-white/10 transition-colors"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Heart className="h-4 w-4" /><span>Wishlist</span>
                    </Link>
                    <Link 
                      href="/collection" 
                      className="flex items-center gap-2 px-4 py-2 text-beige/80 hover:text-beige hover:bg-white/10 transition-colors"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Bookmark className="h-4 w-4" /><span>Collection</span>
                    </Link>
                    <Link 
                      href="/settings" 
                      className="flex items-center gap-2 px-4 py-2 text-beige/80 hover:text-beige hover:bg-white/10 transition-colors"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Settings className="h-4 w-4" /><span>Settings</span>
                    </Link>
                    <hr className="my-2 border-beige/20" />
                    <button 
                      onClick={() => { setShowDropdown(false); handleLogout(); }} 
                      className="w-full flex items-center gap-2 px-4 py-2 text-sakura hover:text-sakura/80 hover:bg-white/10 transition-colors"
                    >
                      <LogOut className="h-4 w-4" /><span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/login" className="font-medium text-matcha-dark/60 hover:text-matcha-dark transition-colors">Login</Link>
                <Link href="/signup" className="px-4 py-2 bg-matcha-dark text-white rounded-xl font-medium hover:bg-matcha-sage transition-colors">Sign Up</Link>
              </div>
            )}
          </div>

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-2">
            {user ? (
              <Link href={`/users/${username}`}>
                <div className="w-8 h-8 bg-matcha-dark rounded-full flex items-center justify-center font-semibold text-sm text-sakura">
                  {displayName ? displayName.charAt(0).toUpperCase() : 'U'}
                </div>
              </Link>
            ) : (
              <Link href="/login" className="px-4 py-2 bg-matcha-dark text-white rounded-xl text-sm font-medium">Login</Link>
            )}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="p-2 rounded-lg hover:bg-matcha-dark/5 transition-colors text-matcha-dark/50"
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

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-matcha-dark/95 backdrop-blur-xl border-t border-beige/20 py-4 px-4">
            <div className="flex flex-col space-y-3">
              <Link 
                href="/matchas" 
                onClick={() => setMobileMenuOpen(false)} 
                className={`transition-colors ${
                  isActive('/matchas') 
                    ? 'text-sakura' 
                    : 'text-beige/70 hover:text-beige'
                }`}
              >
                Browse
              </Link>
              <Link 
                href="/cultivars" 
                onClick={() => setMobileMenuOpen(false)} 
                className={`transition-colors ${
                  isActive('/cultivars') 
                    ? 'text-sakura' 
                    : 'text-beige/70 hover:text-beige'
                }`}
              >
                Cultivars
              </Link>
              <Link 
                href="/matchas/add" 
                onClick={() => setMobileMenuOpen(false)} 
                className={`transition-colors ${
                  isActive('/matchas/add') 
                    ? 'text-sakura' 
                    : 'text-beige/70 hover:text-beige'
                }`}
              >
                Add Matcha
              </Link>
              {user ? (
                <>
                  <Link href={`/users/${username}`} onClick={() => setMobileMenuOpen(false)} className="text-beige/70 hover:text-beige transition-colors">Profile</Link>
                  <Link href="/wishlist" onClick={() => setMobileMenuOpen(false)} className="text-beige/70 hover:text-beige transition-colors">Wishlist</Link>
                  <Link href="/collection" onClick={() => setMobileMenuOpen(false)} className="text-beige/70 hover:text-beige transition-colors">Collection</Link>
                  <Link href="/settings" onClick={() => setMobileMenuOpen(false)} className="text-beige/70 hover:text-beige transition-colors">Settings</Link>
                  <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="text-sakura text-left hover:text-sakura/80 transition-colors">Logout</button>
                </>
              ) : (
                <Link href="/signup" onClick={() => setMobileMenuOpen(false)} className="px-4 py-2 bg-matcha-dark text-white rounded-xl text-center font-medium">Sign Up</Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}