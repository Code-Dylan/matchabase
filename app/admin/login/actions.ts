'use server';

export async function verifyAdminPassword(password: string) {
  // The password is stored securely in Vercel environment variables
  const adminPassword = process.env.ADMIN_PASSWORD;
  
  if (!adminPassword) {
    throw new Error('Admin password not configured in environment variables');
  }
  
  return password === adminPassword;
}