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
            <span className="text-xl font-bold text-dark group-hover:text-sakura transition-colors duration-500">
              Matchabase
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link 
              href="/matchas" 
              className={`font-medium transition-colors ${isActive('/matchas') ? 'text-sakura' : 'text-dark/60 hover:text-dark'}`}
            >
              Browse
            </Link>
            <Link 
              href="/cultivars" 
              className={`font-medium transition-colors ${isActive('/cultivars') ? 'text-sakura' : 'text-dark/60 hover:text-dark'}`}
            >
              Cultivars
            </Link>
            <Link 
              href="/matchas/add" 
              className={`font-medium transition-colors ${isActive('/matchas/add') ? 'text-sakura' : 'text-dark/60 hover:text-dark'}`}
            >
              Add Matcha
            </Link>

            {user ? (
              <div className="relative">
                <button 
                  onClick={() => setShowDropdown(!showDropdown)} 
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-sakura-soft transition-colors"
                >
                  <div className="w-8 h-8 bg-sakura text-dark rounded-full flex items-center justify-center font-semibold text-sm">
                    {displayName ? displayName.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <span className="font-medium text-dark/80">{displayName || 'User'}</span>
                </button>
                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-beige-pale/95 backdrop-blur-xl rounded-xl border border-sakura/20 shadow-2xl py-2">
                    {username && (
                      <Link 
                        href={`/users/${username}`} 
                        className="flex items-center gap-2 px-4 py-2 text-dark/70 hover:text-dark hover:bg-sakura/5 transition-colors"
                        onClick={() => setShowDropdown(false)}
                      >
                        <User className="h-4 w-4" /><span>Profile</span>
                      </Link>
                    )}
                    <Link 
                      href="/wishlist" 
                      className="flex items-center gap-2 px-4 py-2 text-dark/70 hover:text-dark hover:bg-sakura/5 transition-colors"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Heart className="h-4 w-4" /><span>Wishlist</span>
                    </Link>
                    <Link 
                      href="/collection" 
                      className="flex items-center gap-2 px-4 py-2 text-dark/70 hover:text-dark hover:bg-sakura/5 transition-colors"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Bookmark className="h-4 w-4" /><span>Collection</span>
                    </Link>
                    <Link 
                      href="/settings" 
                      className="flex items-center gap-2 px-4 py-2 text-dark/70 hover:text-dark hover:bg-sakura/5 transition-colors"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Settings className="h-4 w-4" /><span>Settings</span>
                    </Link>
                    <hr className="my-2 border-sakura/20" />
                    <button 
                      onClick={() => { setShowDropdown(false); handleLogout(); }} 
                      className="w-full flex items-center gap-2 px-4 py-2 text-sakura hover:text-sakura/80 hover:bg-sakura/5 transition-colors"
                    >
                      <LogOut className="h-4 w-4" /><span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/login" className="font-medium text-dark/60 hover:text-dark transition-colors">Login</Link>
                <Link href="/signup" className="px-4 py-2 bg-matcha-dark text-white rounded-xl font-medium hover:bg-matcha-sage transition-colors">Sign Up</Link>
              </div>
            )}
          </div>

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-2">
            {user ? (
              <Link href={`/users/${username}`}>
                <div className="w-8 h-8 bg-sakura text-dark rounded-full flex items-center justify-center font-semibold text-sm">
                  {displayName ? displayName.charAt(0).toUpperCase() : 'U'}
                </div>
              </Link>
            ) : (
              <Link href="/login" className="px-4 py-2 bg-matcha-dark text-white rounded-xl text-sm font-medium">Login</Link>
            )}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="p-2 rounded-lg hover:bg-sakura/5 transition-colors text-dark/50"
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
          <div className="md:hidden bg-beige-pale/95 backdrop-blur-xl border-t border-sakura/20 py-4 px-4">
            <div className="flex flex-col space-y-3">
              <Link href="/matchas" onClick={() => setMobileMenuOpen(false)} className="text-dark/70 hover:text-dark transition-colors">Browse</Link>
              <Link href="/cultivars" onClick={() => setMobileMenuOpen(false)} className="text-dark/70 hover:text-dark transition-colors">Cultivars</Link>
              <Link href="/matchas/add" onClick={() => setMobileMenuOpen(false)} className="text-dark/70 hover:text-dark transition-colors">Add Matcha</Link>
              {user ? (
                <>
                  <Link href={`/users/${username}`} onClick={() => setMobileMenuOpen(false)} className="text-dark/70 hover:text-dark transition-colors">Profile</Link>
                  <Link href="/wishlist" onClick={() => setMobileMenuOpen(false)} className="text-dark/70 hover:text-dark transition-colors">Wishlist</Link>
                  <Link href="/collection" onClick={() => setMobileMenuOpen(false)} className="text-dark/70 hover:text-dark transition-colors">Collection</Link>
                  <Link href="/settings" onClick={() => setMobileMenuOpen(false)} className="text-dark/70 hover:text-dark transition-colors">Settings</Link>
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