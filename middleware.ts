import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  // Step 1: Create a response object to forward
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  // Step 2: Create the Supabase client, passing cookies from the request
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        // Read cookies from the incoming request
        getAll() {
          return request.cookies.getAll();
        },
        // Write cookies to the outgoing response
        setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
          cookiesToSet.forEach(({ name, value, options }) => {
            // Write to the request for the current middleware chain
            request.cookies.set(name, value);
            // Write to the response to send back to the browser
            response.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  // Step 3: Get the authenticated user
  const { data: { user } } = await supabase.auth.getUser();

  // Step 4: Protect /admin routes
  if (request.nextUrl.pathname.startsWith('/admin')) {
    // If no user is found, redirect to login
    if (!user) {
      const redirectUrl = new URL('/login', request.url);
      redirectUrl.searchParams.set('redirect', request.nextUrl.pathname);
      return NextResponse.redirect(redirectUrl);
    }

    // Optional: Check if the user is the admin
    if (user.email !== 'contactmatchabase@gmail.com') {
      return new NextResponse('Access Denied', { status: 403 });
    }
  }

  // Step 5: Return the response with the updated cookies
  return response;
}

export const config = {
  matcher: [
    // Apply middleware to all routes except static files
    '/((?!_next/static|_next/image|favicon.ico|logo.png).*)',
  ],
};