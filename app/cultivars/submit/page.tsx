import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SubmitCultivarForm } from '@/components/cultivars/SubmitCultivarForm';
import { Leaf, Plus, AlertCircle } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { DottedBackground } from '@/components/effects/DottedBackground';

export default async function SubmitCultivarPage() {
  const supabase = await createClient();

  // Check if user is authenticated
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-cream via-white to-cream">
      <Navbar />

      <main className="flex-1 py-12 relative overflow-hidden">
        <DottedBackground />
        
        <div className="container-custom max-w-4xl relative z-10">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-matcha to-green-600 rounded-2xl mb-6 shadow-lg shadow-matcha/30">
              <Plus className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-matcha-dark mb-4">
              Submit a Cultivar
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Help expand our cultivar database by submitting information about tea plant varieties.
              Your submission will be reviewed before being published.
            </p>
          </div>

          {/* Guidelines */}
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-8">
            <div className="flex items-start gap-4">
              <AlertCircle className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-blue-900 mb-2">
                  Submission Guidelines
                </h3>
                <ul className="text-sm text-blue-800 space-y-2">
                  <li>• Provide accurate and verifiable information about the cultivar</li>
                  <li>• Include scientific sources or references where possible</li>
                  <li>• Focus on tea plant varieties (Camellia sinensis) used for matcha production</li>
                  <li>• Submissions will be reviewed by our team before publication</li>
                  <li>• You'll be credited for approved submissions</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
            {/* Form Header */}
            <div className="bg-gradient-to-r from-matcha-light to-matcha-light/50 px-8 py-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <Leaf className="h-6 w-6 text-matcha-dark" />
                <h2 className="text-2xl font-bold text-matcha-dark">
                  Cultivar Information
                </h2>
              </div>
              <p className="text-gray-600 mt-2">
                Fill in the details about the tea cultivar you'd like to submit.
              </p>
            </div>

            {/* Form Content */}
            <div className="p-8 md:p-12">
              <SubmitCultivarForm userId={user.id} />
            </div>
          </div>

          {/* Help Section */}
          <div className="mt-8 bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
            <h3 className="font-bold text-matcha-dark mb-3">
              Need Help?
            </h3>
            <p className="text-gray-600 mb-4">
              If you're unsure about any information or need assistance with your submission,
              feel free to reach out to our team.
            </p>
            <a
              href="mailto:contactmatchabase@gmail.com"
              className="text-matcha hover:text-matcha-dark font-medium transition-colors"
            >
              Contact Support →
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
