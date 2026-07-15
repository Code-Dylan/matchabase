import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function POST(
  request: Request,
  { params }: { params: { reviewId: string } }
) {
  const cookieStore = await cookies()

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
            // Ignore in server components
          }
        },
      },
    }
  )

  const { data: { user }, error: userError } = await supabase.auth.getUser()
  if (userError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { voteType } = await request.json()
  if (!['helpful', 'unhelpful'].includes(voteType)) {
    return NextResponse.json({ error: 'Invalid vote type' }, { status: 400 })
  }

  const reviewId = params.reviewId

  // Check existing vote
  const { data: existing } = await supabase
    .from('review_votes')
    .select('vote_type')
    .eq('review_id', reviewId)
    .eq('user_id', user.id)
    .single()

  if (existing) {
    // Remove vote
    await supabase
      .from('review_votes')
      .delete()
      .eq('review_id', reviewId)
      .eq('user_id', user.id)
    return NextResponse.json({ success: true, voteRemoved: true })
  } else {
    // Add vote
    await supabase
      .from('review_votes')
      .insert({ review_id: reviewId, user_id: user.id, vote_type: voteType })
    return NextResponse.json({ success: true, voteAdded: true })
  }
}