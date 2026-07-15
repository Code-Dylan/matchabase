import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProfileSettings } from '@/components/settings/ProfileSettings';
import { AccountSettings } from '@/components/settings/AccountSettings';
import { SecuritySettings } from '@/components/settings/SecuritySettings';
import { User, Settings as SettingsIcon, Shield } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { DottedBackground } from '@/components/effects/DottedBackground';

export default async function SettingsPage() {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    redirect('/login');
  }

  // Fetch profile – cast to any to avoid 'never' type
  const { data: profileRaw } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  const profile = profileRaw as any;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-cream via-white to-cream">
      <Navbar />

      <main className="flex-1 py-12 relative overflow-hidden">
        <DottedBackground />
        
        <div className="container-custom max-w-4xl relative z-10">
          {/* Page Header */}
          <div className="mb-12 text-center animate-fadeInUp">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-matcha to-green-600 rounded-2xl mb-6 shadow-lg shadow-matcha/30">
              <SettingsIcon className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-matcha-dark mb-4">
              Account Settings
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Manage your profile, account preferences, and security settings
            </p>
          </div>

          <div className="space-y-8">
            {/* Profile Settings Section */}
            <div className="content-box bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden animate-fadeInUp" style={{ animationDelay: '100ms' }}>
              <div className="bg-gradient-to-r from-matcha-light/30 to-matcha-light/10 px-8 py-6 border-b border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-white rounded-xl shadow-sm">
                    <User className="h-6 w-6 text-matcha" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-matcha-dark mb-1">
                      Profile Settings
                    </h2>
                    <p className="text-gray-600">
                      Update your public profile information
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <ProfileSettings profile={profile} userId={user.id} />
              </div>
            </div>

            {/* Account Settings Section */}
            <div className="content-box bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden animate-fadeInUp" style={{ animationDelay: '200ms' }}>
              <div className="bg-gradient-to-r from-blue-50 to-blue-50/30 px-8 py-6 border-b border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-white rounded-xl shadow-sm">
                    <SettingsIcon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-matcha-dark mb-1">
                      Account Settings
                    </h2>
                    <p className="text-gray-600">
                      Manage your email and account preferences
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <AccountSettings user={user} />
              </div>
            </div>

            {/* Security Settings Section */}
            <div className="content-box bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden animate-fadeInUp" style={{ animationDelay: '300ms' }}>
              <div className="bg-gradient-to-r from-purple-50 to-purple-50/30 px-8 py-6 border-b border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-white rounded-xl shadow-sm">
                    <Shield className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-matcha-dark mb-1">
                      Security Settings
                    </h2>
                    <p className="text-gray-600">
                      Update your password and security preferences
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <SecuritySettings />
              </div>
            </div>

            {/* Danger Zone */}
            <div className="content-box bg-white rounded-2xl shadow-lg border-2 border-red-200 overflow-hidden animate-fadeInUp" style={{ animationDelay: '400ms' }}>
              <div className="bg-gradient-to-r from-red-50 to-red-50/30 px-8 py-6 border-b border-red-200">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-white rounded-xl shadow-sm">
                    <span className="text-2xl">⚠️</span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-red-700 mb-1">
                      Danger Zone
                    </h2>
                    <p className="text-gray-600">
                      Irreversible and destructive actions
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-6 p-4 bg-red-50 rounded-xl border border-red-100">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        Delete Account
                      </h3>
                      <p className="text-sm text-gray-600">
                        Permanently delete your account and all associated data. This action cannot be undone.
                      </p>
                    </div>
                    <button
                      className="flex-shrink-0 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg
                               transition-colors font-medium text-sm shadow-sm hover:shadow-md"
                    >
                      Delete Account
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center text-gray-600 animate-fadeInUp" style={{ animationDelay: '500ms' }}>
            <p className="mb-2">Need help with your account?</p>
            <a
              href="/contact"
              className="text-matcha hover:text-matcha-dark font-semibold transition-colors"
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