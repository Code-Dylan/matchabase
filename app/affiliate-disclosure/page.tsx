import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function AffiliateDisclosurePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-cream py-16">
        <div className="container-custom max-w-4xl">
          <div className="bg-white rounded-2xl shadow-lg p-12">
            <h1 className="text-5xl font-bold text-matcha-dark mb-6">
              Affiliate Disclosure
            </h1>

            <p className="text-gray-600 mb-8">
              <strong>Last Updated:</strong> March 2026
            </p>

            <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
              <p className="text-xl text-matcha leading-relaxed">
                Transparency is important to us. Here's how affiliate links work on Matchabase.
              </p>

              <h2 className="text-3xl font-bold text-matcha-dark mt-8 mb-4">
                What Are Affiliate Links?
              </h2>
              <p>
                Matchabase may include affiliate links to matcha products. This means that when you click on certain links and make a purchase, we may earn a small commission at no additional cost to you.
              </p>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                How It Works
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Some product links (especially Amazon links) may contain affiliate tracking codes</li>
                <li>If you purchase a product after clicking one of these links, we may earn a commission</li>
                <li>The price you pay is exactly the same whether you use our link or not</li>
                <li>You are never obligated to purchase through our links</li>
              </ul>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Our Commitment to Honest Reviews
              </h2>
              <p>
                The presence of affiliate links does not influence our reviews or recommendations. All reviews on Matchabase are written by real users sharing their genuine experiences.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>We do not accept payment for positive reviews</li>
                <li>User reviews are always authentic and unbiased</li>
                <li>Products are rated based on community feedback, not affiliate potential</li>
                <li>We display both affiliated and non-affiliated products equally</li>
              </ul>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Affiliate Programs
              </h2>
              <p>
                Matchabase participates in the following affiliate programs:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Amazon Associates:</strong> We are a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com</li>
                <li><strong>Other Matcha Brands:</strong> We may partner with individual matcha brands and retailers on a case-by-case basis</li>
              </ul>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Why We Use Affiliate Links
              </h2>
              <p>
                Affiliate commissions help us:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Cover hosting and operational costs</li>
                <li>Maintain and improve the Matchabase platform</li>
                <li>Keep the service free for all users</li>
                <li>Continue building features for the matcha community</li>
              </ul>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Your Choice
              </h2>
              <p>
                Using our affiliate links is entirely optional and helps support Matchabase, but you are always free to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Navigate directly to brand websites</li>
                <li>Search for products independently</li>
                <li>Compare prices across retailers</li>
                <li>Purchase wherever you prefer</li>
              </ul>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                FTC Compliance
              </h2>
              <p>
                This disclosure is in compliance with the Federal Trade Commission's 16 CFR, Part 255: "Guides Concerning the Use of Endorsements and Testimonials in Advertising."
              </p>

              <div className="mt-12 p-6 bg-matcha-light rounded-xl">
                <p className="text-center text-matcha-dark font-semibold">
                  Questions about affiliate links? <a href="/contact" className="text-matcha hover:underline">Contact us</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
