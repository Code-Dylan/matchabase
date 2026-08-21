import Link from 'next/link';

export function Footer() {
  return (
    <footer className="footer-dark text-washi/60 py-12">
      <div className="container-custom max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold text-washi mb-4">About Matchabase</h3>
            <p className="text-sm text-washi/50 leading-relaxed">
              The community-driven encyclopedia for matcha lovers. Discover, review, and share your favorite matcha products.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-washi mb-4">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/matchas" className="text-washi/50 hover:text-washi transition-colors">Browse Matchas</Link></li>
              <li><Link href="/cultivars" className="text-washi/50 hover:text-washi transition-colors">Cultivar Guide</Link></li>
              <li><Link href="/matchas/add" className="text-washi/50 hover:text-washi transition-colors">Submit a Matcha</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold text-washi mb-4">Community</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-washi/50 hover:text-washi transition-colors">About Us</Link></li>
              <li><Link href="/community-guidelines" className="text-washi/50 hover:text-washi transition-colors">Guidelines</Link></li>
              <li><Link href="/contact" className="text-washi/50 hover:text-washi transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold text-washi mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy-policy" className="text-washi/50 hover:text-washi transition-colors">Privacy</Link></li>
              <li><Link href="/terms-of-service" className="text-washi/50 hover:text-washi transition-colors">Terms</Link></li>
              <li><Link href="/affiliate-disclosure" className="text-washi/50 hover:text-washi transition-colors">Affiliate</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-washi/10 pt-8 text-center">
          <p className="text-sm text-washi/30">
            © 2026 Matchabase. Built with <span className="text-sakura">🌸</span> for the matcha community.
          </p>
        </div>
      </div>
    </footer>
  );
}