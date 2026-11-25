'use client';

import Link from 'next/link';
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
        supabase.from('user_profiles').select('display_name, username').eq('id', user.id).single().then(({ data }) => {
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
        supabase.from('user_profiles').select('display_name, username').eq('id', session.user.id).single().then(({ data }) => {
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
    <nav className="sticky top-0 z-50 w-full bg-[#F3EEE5]/95 backdrop-blur-md border-b border-[#D9D2C6]/50 relative overflow-visible">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* ✅ The Physical Fabric Ribbon */}
        <Link href="/" className="block absolute left-4 top-0 z-30 group">
          <div className="relative w-[34px] h-[130px] drop-shadow-[3px_5px_5px_rgba(50,30,30,0.18)] transition-transform duration-500 ease-out group-hover:translate-y-2 group-hover:rotate-[-1deg]">
            <svg viewBox="0 0 34 130" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              {/* Main Fabric Body */}
              <path d="M0 0H34V100L17 85L0 100V0Z" fill="url(#paint0_linear)" />
              {/* Center Fold/Shadow */}
              <path d="M15 0H19V90H15V0Z" fill="rgba(0,0,0,0.06)" />
              {/* Highlight */}
              <path d="M4 0H8V95H4V0Z" fill="rgba(255,255,255,0.15)" />
              
              <defs>
                <linearGradient id="paint0_linear" x1="0" y1="0" x2="34" y2="0" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#B98589" />
                  <stop offset="0.25" stopColor="#E3BDBD" />
                  <stop offset="0.5" stopColor="#EAC8C5" />
                  <stop offset="0.8" stopColor="#D5A5A6" />
                  <stop offset="1" stopColor="#B98589" />
                </linearGradient>
              </defs>
            </svg>
            {/* Subtle Fabric Grain Overlay */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.15] mix-blend-overlay" style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 2px, #000 2px, #000 3px)' }} />
          </div>
        </Link>

        <div className="flex items-center justify-between h-20 pl-12">
          <Link href="/" className="flex items-center group">
            <span className="text-2xl font-bold font-serif text-[#17271C] group-hover:text-[#D5A3A5] transition-colors duration-300">
              Matchabase
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/matchas" className={`editorial-link text-sm ${isActive('/matchas') ? 'text-[#17271C] font-bold' : ''}`}>
              Browse
            </Link>
            <Link href="/cultivars" className={`editorial-link text-sm ${isActive('/cultivars') ? 'text-[#17271C] font-bold' : ''}`}>
              Cultivars
            </Link>
            <Link href="/brands" className={`editorial-link text-sm ${isActive('/brands') ? 'text-[#17271C] font-bold' : ''}`}>
              Brands
            </Link>
            <Link href="/matchas/add" className={`editorial-link text-sm ${isActive('/matchas/add') ? 'text-[#17271C] font-bold' : ''}`}>
              Add Matcha
            </Link>

            {user ? (
              <div className="relative">
                <button onClick={() => setShowDropdown(!showDropdown)} className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-[#E9E1D5] transition-colors">
                  <div className="w-8 h-8 bg-[#17271C] rounded-full flex items-center justify-center font-semibold text-sm text-[#F3EEE5]">
                    {displayName ? displayName.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <span className="font-medium text-[#29362B]">{displayName || 'User'}</span>
                </button>
                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-[#F8F5EF] rounded-lg border border-[#D9D2C6] shadow-lg py-2">
                    {username && (
                      <Link href={`/users/${username}`} className="flex items-center gap-2 px-4 py-2 text-sm text-[#29362B] hover:bg-[#E9E1D5]" onClick={() => setShowDropdown(false)}>
                        <User className="h-4 w-4" /><span>Profile</span>
                      </Link>
                    )}
                    <Link href="/wishlist" className="flex items-center gap-2 px-4 py-2 text-sm text-[#29362B] hover:bg-[#E9E1D5]" onClick={() => setShowDropdown(false)}>
                      <Heart className="h-4 w-4" /><span>Wishlist</span>
                    </Link>
                    <Link href="/collection" className="flex items-center gap-2 px-4 py-2 text-sm text-[#29362B] hover:bg-[#E9E1D5]" onClick={() => setShowDropdown(false)}>
                      <Bookmark className="h-4 w-4" /><span>Collection</span>
                    </Link>
                    <Link href="/settings" className="flex items-center gap-2 px-4 py-2 text-sm text-[#29362B] hover:bg-[#E9E1D5]" onClick={() => setShowDropdown(false)}>
                      <Settings className="h-4 w-4" /><span>Settings</span>
                    </Link>
                    <hr className="my-2 border-[#D9D2C6]" />
                    <button onClick={() => { setShowDropdown(false); handleLogout(); }} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-[#B98589] hover:bg-[#E9E1D5]">
                      <LogOut className="h-4 w-4" /><span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link href="/login" className="editorial-link text-sm">Login</Link>
                <Link href="/signup" className="btn-editorial text-sm">Sign Up</Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-2">
            {user ? (
              <Link href={`/users/${username}`}>
                <div className="w-8 h-8 bg-[#17271C] rounded-full flex items-center justify-center font-semibold text-sm text-[#F3EEE5]">
                  {displayName ? displayName.charAt(0).toUpperCase() : 'U'}
                </div>
              </Link>
            ) : (
              <Link href="/login" className="btn-editorial text-sm px-4 py-2">Login</Link>
            )}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-[#29362B]">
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
          <div className="md:hidden bg-[#F3EEE5] border-t border-[#D9D2C6] py-4 px-4 absolute w-full left-0 shadow-lg">
            <div className="flex flex-col space-y-4">
              <Link href="/matchas" onClick={() => setMobileMenuOpen(false)} className="text-[#29362B] font-medium">Browse</Link>
              <Link href="/cultivars" onClick={() => setMobileMenuOpen(false)} className="text-[#29362B] font-medium">Cultivars</Link>
              <Link href="/brands" onClick={() => setMobileMenuOpen(false)} className="text-[#29362B] font-medium">Brands</Link>
              <Link href="/matchas/add" onClick={() => setMobileMenuOpen(false)} className="text-[#29362B] font-medium">Add Matcha</Link>
              {user ? (
                <>
                  <hr className="border-[#D9D2C6]" />
                  <Link href={`/users/${username}`} onClick={() => setMobileMenuOpen(false)} className="text-[#29362B] font-medium">Profile</Link>
                  <Link href="/wishlist" onClick={() => setMobileMenuOpen(false)} className="text-[#29362B] font-medium">Wishlist</Link>
                  <Link href="/collection" onClick={() => setMobileMenuOpen(false)} className="text-[#29362B] font-medium">Collection</Link>
                  <Link href="/settings" onClick={() => setMobileMenuOpen(false)} className="text-[#29362B] font-medium">Settings</Link>
                  <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="text-[#B98589] text-left font-medium">Logout</button>
                </>
              ) : (
                <Link href="/signup" onClick={() => setMobileMenuOpen(false)} className="btn-editorial text-center mt-2">Sign Up</Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
