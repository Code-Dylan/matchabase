import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Mail } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-cream py-16">
        <div className="container-custom max-w-4xl">
          <div className="bg-white rounded-2xl shadow-lg p-12">
            <h1 className="text-5xl font-bold text-matcha-dark mb-6">
              Contact Us
            </h1>

            <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
              <p className="text-xl text-matcha leading-relaxed">
                We'd love to hear from you! Whether you have questions, feedback, or just want to say hello.
              </p>

              {/* Single Large Email Box */}
              <div className="my-12">
                <a 
                  href="mailto:contactmatchabase@gmail.com"
                  className="block bg-gradient-to-br from-matcha to-matcha-dark hover:from-matcha-dark hover:to-matcha
                           text-white rounded-2xl p-12 text-center
                           shadow-xl hover:shadow-2xl
                           transition-all duration-300
                           hover:-translate-y-1
                           group"
                >
                  <Mail className="h-20 w-20 mx-auto mb-6 group-hover:scale-110 transition-transform" />
                  <h2 className="text-3xl font-bold mb-3">Get In Touch</h2>
                  <p className="text-white/90 text-lg mb-6">
                    Questions, feedback, or technical support
                  </p>
                  <div className="text-2xl font-bold bg-white/20 backdrop-blur-sm rounded-xl py-4 px-6 inline-block">
                    contactmatchabase@gmail.com
                  </div>
                </a>
              </div>

              <h2 className="text-3xl font-bold text-matcha-dark mt-16 mb-6">
                Frequently Asked Questions
              </h2>

              <div className="space-y-6">
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-bold text-matcha-dark text-xl mb-3">
                    How do I submit a new matcha?
                  </h3>
                  <p className="text-gray-700">
                    Click "Add Matcha" in the navigation menu. Fill out the form with accurate 
                    information about the matcha product. Your submission will be reviewed before 
                    being published.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-bold text-matcha-dark text-xl mb-3">
                    Can I edit or delete my review?
                  </h3>
                  <p className="text-gray-700">
                    Yes! When viewing a matcha you've reviewed, you'll see "Edit" and "Delete" 
                    buttons next to your review. Only you can edit or delete your own reviews.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-bold text-matcha-dark text-xl mb-3">
                    How do affiliate links work?
                  </h3>
                  <p className="text-gray-700">
                    Some matcha product links may include affiliate tags. This means if you purchase 
                    through our link, we may earn a small commission at no extra cost to you. This 
                    helps us maintain and improve Matchabase.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-bold text-matcha-dark text-xl mb-3">
                    How can I contribute?
                  </h3>
                  <p className="text-gray-700">
                    The best way to contribute is by writing detailed, honest reviews and submitting 
                    new matcha products. You can also suggest new cultivars and help improve existing 
                    product information.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-bold text-matcha-dark text-xl mb-3">
                    What if I forgot my password?
                  </h3>
                  <p className="text-gray-700">
                    Click "Forgot your password?" on the login page. Enter your email address and 
                    we'll send you a password reset link.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-bold text-matcha-dark text-xl mb-3">
                    How long do submissions take to review?
                  </h3>
                  <p className="text-gray-700">
                    We typically review new matcha and cultivar submissions within 24-48 hours. 
                    You'll receive a notification once your submission is approved or if we need 
                    additional information.
                  </p>
                </div>
              </div>

              <div className="mt-12 p-6 bg-matcha-light rounded-xl text-center">
                <p className="text-matcha-dark">
                  <strong>Response Time:</strong> We typically respond within 24-48 hours.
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
