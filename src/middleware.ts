
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('firebaseAuthToken');
  const { pathname } = request.nextUrl;

  // Se o usuário não está autenticado e tenta acessar /admin, redirecione para /login
  if (!token && pathname.startsWith('/admin')) {
    const loginUrl = new URL('/login', request.url);
    return NextResponse.redirect(loginUrl);
  }

  // Se o usuário está autenticado e tenta acessar /login, redirecione para /admin
  if (token && pathname.startsWith('/login')) {
    const adminUrl = new URL('/admin', request.url);
    return NextResponse.redirect(adminUrl);
  }

  return NextResponse.next();
}

// Configuração do matcher para aplicar o middleware apenas nas rotas relevantes
export const config = {
  matcher: ['/admin/:path*', '/login'],
};
