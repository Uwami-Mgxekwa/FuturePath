import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Routes that require authentication only
const protectedRoutes = [
  "/dashboard",
  "/courses",
  "/jobs",
  "/profile",
  "/certificates",
  "/ask-ai",
  "/cv-builder",
  "/study-further",
  "/admin", // admin is protected (must be logged in) but role check happens client-side
];

// Routes only for unauthenticated users
const authRoutes = ["/auth"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const token =
    request.cookies.get("firebase-token")?.value ||
    request.cookies.get("__session")?.value;

  const isProtected = protectedRoutes.some(
    (route) => pathname === route || pathname.startsWith(route + "/")
  );

  const isAuthRoute = authRoutes.some(
    (route) => pathname === route || pathname.startsWith(route + "/")
  );

  // Not logged in → redirect to auth
  if (isProtected && !token) {
    const url = request.nextUrl.clone();
    url.pathname = "/auth";
    url.searchParams.set("redirect", pathname);
    return NextResponse.redirect(url);
  }

  // Already logged in trying to access auth → redirect to dashboard
  if (isAuthRoute && token) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.png|.*\\.jpg|.*\\.jpeg|.*\\.gif|.*\\.svg|.*\\.mp4|.*\\.jfif|.*\\.webp).*)",
  ],
};
