import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ForgotPasswordForm } from '@/components/auth/ForgotPasswordForm';

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-cream flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          {/* Card */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-matcha-dark mb-2">
                Reset Password
              </h1>
              <p className="text-text-secondary">
                Enter your email and we'll send you a reset link
              </p>
            </div>

            <ForgotPasswordForm />

            <div className="mt-6 text-center">
              <a
                href="/login"
                className="text-sm text-matcha hover:text-matcha-dark transition-colors"
              >
                ← Back to Login
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
