import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ResetPasswordForm } from '@/components/auth/ResetPasswordForm';

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-cream flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          {/* Card */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-matcha-dark mb-2">
                Set New Password
              </h1>
              <p className="text-text-secondary">
                Enter your new password below
              </p>
            </div>

            <ResetPasswordForm />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
