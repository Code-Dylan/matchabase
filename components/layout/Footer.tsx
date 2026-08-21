import Link from 'next/link';

export function Footer() {
  return (
    <footer className="glass rounded-none border-x-0 border-b-0 mt-auto">
      <div className="container-custom max-w-6xl py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">About Matchabase</h3>
            <p className="text-sm text-white/60 leading-relaxed">
              The community-driven encyclopedia for matcha lovers. Discover, review, and share your favorite matcha products.
            </p>
          </div>

          {/* Explore Section */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/matchas" className="text-white/60 hover:text-white transition-colors">
                  Browse Matchas
                </Link>
              </li>
              <li>
                <Link href="/cultivars" className="text-white/60 hover:text-white transition-colors">
                  Cultivar Guide
                </Link>
              </li>
              <li>
                <Link href="/matchas/add" className="text-white/60 hover:text-white transition-colors">
                  Submit a Matcha
                </Link>
              </li>
            </ul>
          </div>

          {/* Community Section */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Community</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-white/60 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/community-guidelines" className="text-white/60 hover:text-white transition-colors">
                  Community Guidelines
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/60 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Section */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy-policy" className="text-white/60 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="text-white/60 hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure" className="text-white/60 hover:text-white transition-colors">
                  Affiliate Disclosure
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-sm text-white/40">
            © 2026 Matchabase. Built with 💚 for the matcha community.
          </p>
        </div>
      </div>
    </footer>
  );
}