import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {

    // always redirect '/' route to '/dashboard'
    if(request.nextUrl.pathname === '/'){
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    // jwt auth token - For protected route
    const authUser = request.cookies.get('GL_Token')?.value;
    if(authUser){
        return NextResponse.next();
    }
    return NextResponse.redirect(new URL('/login', request.url));
    
}

export const config = {
  matcher: ['/', '/seat', '/student', '/payments'],
}