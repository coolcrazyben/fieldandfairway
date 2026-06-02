import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

const PREVIEW_COOKIE = 'ff_preview'
const SUPABASE_PROTECTED = ['/profile', '/messages', '/listings/new']
// Paths that bypass the preview gate entirely
const PREVIEW_PUBLIC = ['/', '/enter']

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const hasPreview = request.cookies.get(PREVIEW_COOKIE)?.value === '1'

  // Authenticated user hitting the waitlist root → send them into the app
  if (pathname === '/' && hasPreview) {
    return NextResponse.redirect(new URL('/home', request.url))
  }

  // Preview gate: block all non-public paths unless preview cookie is set
  const isPreviewPublic =
    PREVIEW_PUBLIC.includes(pathname) || pathname.startsWith('/api/enter')

  if (!isPreviewPublic && !hasPreview) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // --- Supabase auth gate for truly protected routes ---
  let supabaseResponse = NextResponse.next({ request })

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (url && key && !url.includes('your-project')) {
    const supabase = createServerClient(url, key, {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    })

    const {
      data: { user },
    } = await supabase.auth.getUser()

    const isSupabaseProtected = SUPABASE_PROTECTED.some((p) =>
      pathname.startsWith(p)
    )

    if (!user && isSupabaseProtected) {
      const loginUrl = request.nextUrl.clone()
      loginUrl.pathname = '/login'
      loginUrl.searchParams.set('next', pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
