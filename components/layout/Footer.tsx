import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-[#101D14] py-16 border-t border-[#F8F5EF]/10">
      <div className="container-custom max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12">
          
          <div>
            <h3 className="text-lg font-serif text-[#F8F5EF] mb-4">About Matchabase</h3>
            <p className="text-sm text-[#F8F5EF]/60 leading-relaxed">
              The community-driven encyclopedia for matcha lovers. Discover, review, and share your favorite matcha products.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-serif text-[#F8F5EF] mb-4">Explore</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/matchas" className="text-[#F8F5EF]/60 hover:text-[#F8F5EF] transition-colors">Browse Matchas</Link></li>
              <li><Link href="/cultivars" className="text-[#F8F5EF]/60 hover:text-[#F8F5EF] transition-colors">Cultivar Guide</Link></li>
              <li><Link href="/matchas/add" className="text-[#F8F5EF]/60 hover:text-[#F8F5EF] transition-colors">Submit a Matcha</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-serif text-[#F8F5EF] mb-4">Community</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/about" className="text-[#F8F5EF]/60 hover:text-[#F8F5EF] transition-colors">About Us</Link></li>
              <li><Link href="/community-guidelines" className="text-[#F8F5EF]/60 hover:text-[#F8F5EF] transition-colors">Guidelines</Link></li>
              <li><Link href="/contact" className="text-[#F8F5EF]/60 hover:text-[#F8F5EF] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-serif text-[#F8F5EF] mb-4">Legal</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/privacy-policy" className="text-[#F8F5EF]/60 hover:text-[#F8F5EF] transition-colors">Privacy</Link></li>
              <li><Link href="/terms-of-service" className="text-[#F8F5EF]/60 hover:text-[#F8F5EF] transition-colors">Terms</Link></li>
              <li><Link href="/affiliate-disclosure" className="text-[#F8F5EF]/60 hover:text-[#F8F5EF] transition-colors">Affiliate</Link></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-[#F8F5EF]/10 pt-8 text-center flex flex-col items-center gap-2">
          <p className="text-sm text-[#F8F5EF]/40">
            © 2026 Matchabase. Built with <span className="text-[#D5A3A5]">🌸</span> for the matcha community.
          </p>
        </div>
      </div>
    </footer>
  );
}
