import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function DELETE(request: Request) {
  const cookieStore = await cookies()

  // 1. Create standard server client to authenticate the user
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet: { name: string; value: string; options: any }[]) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // Ignore errors in server components
          }
        },
      },
    }
  )

  // Get current authenticated user
  const { data: { user }, error: userError } = await supabase.auth.getUser()
  if (userError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // 2. Create admin client using SERVICE_ROLE_KEY (no cookie handling needed)
  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  )

  // Delete user profile (optional)
  const { error: profileError } = await supabase
    .from('user_profiles')
    .delete()
    .eq('id', user.id)

  if (profileError) {
    console.error('Profile deletion error:', profileError)
    // Continue to delete auth user anyway
  }

  // Delete auth user using admin client
  const { error: authDeleteError } = await supabaseAdmin.auth.admin.deleteUser(
    user.id
  )

  if (authDeleteError) {
    console.error('Auth deletion error:', authDeleteError)
    return NextResponse.json(
      { error: 'Failed to delete account' },
      { status: 500 }
    )
  }

  return NextResponse.json({ success: true })
}