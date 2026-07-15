import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-cream py-16">
        <div className="container-custom max-w-4xl">
          <div className="bg-white rounded-2xl shadow-lg p-12">
            <h1 className="text-5xl font-bold text-matcha-dark mb-6">
              Privacy Policy
            </h1>

            <p className="text-gray-600 mb-8">
              <strong>Last Updated:</strong> March 2026
            </p>

            <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
              <h2 className="text-3xl font-bold text-matcha-dark mt-8 mb-4">
                Information We Collect
              </h2>
              <p>
                When you use Matchabase, we collect the following information:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Account Information:</strong> Email address, username, and password when you create an account</li>
                <li><strong>Profile Information:</strong> Display name, bio, and profile picture (if you choose to add them)</li>
                <li><strong>User Content:</strong> Reviews, ratings, matcha submissions, and cultivar submissions you create</li>
                <li><strong>Usage Data:</strong> Information about how you use the website, including pages visited and features used</li>
              </ul>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                How We Use Your Information
              </h2>
              <p>
                We use your information to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Provide and maintain the Matchabase service</li>
                <li>Display your reviews and contributions to the community</li>
                <li>Send you important updates about your account or the service</li>
                <li>Improve our website and user experience</li>
                <li>Prevent fraud and abuse</li>
              </ul>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Information Sharing
              </h2>
              <p>
                We do not sell your personal information. We may share information in the following circumstances:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Public Content:</strong> Your reviews, ratings, and profile information are visible to other users</li>
                <li><strong>Service Providers:</strong> We use third-party services (hosting, analytics) that may access your data to provide services</li>
                <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
              </ul>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Data Security
              </h2>
              <p>
                We implement appropriate security measures to protect your personal information. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
              </p>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Your Rights
              </h2>
              <p>
                You have the right to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Access and update your personal information through your account settings</li>
                <li>Delete your account and associated data</li>
                <li>Opt out of marketing communications</li>
                <li>Request a copy of your data</li>
              </ul>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Cookies
              </h2>
              <p>
                We use cookies and similar technologies to maintain your session and improve your experience. You can control cookie settings through your browser.
              </p>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Children's Privacy
              </h2>
              <p>
                Matchabase is not intended for users under 13 years old. We do not knowingly collect information from children under 13.
              </p>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Changes to This Policy
              </h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify users of significant changes via email or website notice.
              </p>

              <div className="mt-12 p-6 bg-matcha-light rounded-xl">
                <p className="text-center text-matcha-dark font-semibold">
                  Questions about privacy? <a href="/contact" className="text-matcha hover:underline">Contact us</a>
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
