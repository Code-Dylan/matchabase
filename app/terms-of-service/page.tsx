import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-cream py-16">
        <div className="container-custom max-w-4xl">
          <div className="bg-white rounded-2xl shadow-lg p-12">
            <h1 className="text-5xl font-bold text-matcha-dark mb-6">
              Terms of Service
            </h1>

            <p className="text-gray-600 mb-8">
              <strong>Last Updated:</strong> March 2026
            </p>

            <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
              <h2 className="text-3xl font-bold text-matcha-dark mt-8 mb-4">
                Acceptance of Terms
              </h2>
              <p>
                By accessing and using Matchabase, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our service.
              </p>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                User Accounts
              </h2>
              <p>
                To use certain features, you must create an account. You agree to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Provide accurate and complete information</li>
                <li>Maintain the security of your password</li>
                <li>Be responsible for all activity under your account</li>
                <li>Notify us immediately of any unauthorized access</li>
              </ul>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                User Content
              </h2>
              <p>
                You retain ownership of content you submit (reviews, ratings, submissions). By posting content, you grant Matchabase a non-exclusive, worldwide, royalty-free license to use, display, and distribute your content on the platform.
              </p>
              <p>
                You agree not to post content that:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Is false, misleading, or fraudulent</li>
                <li>Violates others' intellectual property rights</li>
                <li>Contains spam or unsolicited promotions</li>
                <li>Is offensive, discriminatory, or harassing</li>
                <li>Violates any applicable laws</li>
              </ul>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Prohibited Activities
              </h2>
              <p>
                You may not:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Manipulate ratings or reviews</li>
                <li>Scrape or harvest data from the website</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Impersonate others or misrepresent your affiliation</li>
                <li>Use the service for illegal purposes</li>
              </ul>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Intellectual Property
              </h2>
              <p>
                The Matchabase website, design, features, and functionality are owned by Matchabase and protected by copyright, trademark, and other intellectual property laws.
              </p>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Disclaimer
              </h2>
              <p>
                Matchabase is provided "as is" without warranties of any kind. We do not guarantee the accuracy of user-submitted content. Product recommendations and reviews are opinions of individual users and do not constitute professional advice.
              </p>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Limitation of Liability
              </h2>
              <p>
                To the maximum extent permitted by law, Matchabase shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the service.
              </p>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Termination
              </h2>
              <p>
                We reserve the right to suspend or terminate your account at any time for violations of these Terms of Service or for any other reason at our discretion.
              </p>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Changes to Terms
              </h2>
              <p>
                We may modify these Terms of Service at any time. Continued use of the service after changes constitutes acceptance of the new terms.
              </p>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Governing Law
              </h2>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of the United States, without regard to its conflict of law provisions.
              </p>

              <div className="mt-12 p-6 bg-matcha-light rounded-xl">
                <p className="text-center text-matcha-dark font-semibold">
                  Questions about these terms? <a href="/contact" className="text-matcha hover:underline">Contact us</a>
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
