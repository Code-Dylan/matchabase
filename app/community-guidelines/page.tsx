import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function CommunityGuidelinesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-cream py-16">
        <div className="container-custom max-w-4xl">
          <div className="bg-white rounded-2xl shadow-lg p-12">
            <h1 className="text-5xl font-bold text-matcha-dark mb-6">
              Community Guidelines
            </h1>

            <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
              <p className="text-xl text-matcha leading-relaxed">
                Help us maintain a welcoming, helpful community for all matcha enthusiasts.
              </p>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Be Respectful
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Treat all community members with kindness and respect</li>
                <li>Disagree constructively and focus on the matcha, not the person</li>
                <li>Avoid offensive language, personal attacks, or harassment</li>
                <li>Remember that taste is subjective - what works for you may not work for others</li>
              </ul>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Write Honest Reviews
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Share your genuine experiences with matcha products</li>
                <li>Provide helpful details about flavor, preparation, and use cases</li>
                <li>Avoid reviewing products you haven't personally tried</li>
                <li>Disclose any potential conflicts of interest (if you work for a brand, etc.)</li>
              </ul>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Submit Quality Content
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Ensure matcha submissions have accurate information</li>
                <li>Check for duplicates before adding new products</li>
                <li>Use proper spelling and grammar</li>
                <li>Add relevant cultivar information when available</li>
              </ul>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                No Spam or Self-Promotion
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Don't use Matchabase solely to promote your own products or business</li>
                <li>Avoid posting the same content repeatedly</li>
                <li>Don't manipulate ratings or reviews</li>
                <li>Keep promotional content minimal and relevant</li>
              </ul>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Respect Privacy
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Don't share others' personal information</li>
                <li>Keep conversations appropriate and professional</li>
                <li>Report any concerning behavior to moderators</li>
              </ul>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Enforcement
              </h2>
              <p>
                Violations of these guidelines may result in content removal, account warnings, 
                or permanent bans, depending on the severity. We reserve the right to remove 
                any content or ban any user at our discretion to maintain a positive community environment.
              </p>

              <div className="mt-12 p-6 bg-matcha-light rounded-xl">
                <p className="text-center text-matcha-dark font-semibold">
                  Questions about these guidelines? <a href="/contact" className="text-matcha hover:underline">Contact us</a>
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
