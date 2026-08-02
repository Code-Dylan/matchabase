// app/admin/login/page.tsx
import { Suspense } from 'react';
import AdminLoginContent from './AdminLoginContent';

export const dynamic = 'force-dynamic';

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <AdminLoginContent />
    </Suspense>
  );
}