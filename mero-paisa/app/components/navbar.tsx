// src/components/Navbar.tsx
"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { usePathname } from "next/navigation";
export default function Navbar() {
    const { data: session } = useSession();
  const pathname = usePathname();
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-blue-700">
          FinancePro
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex gap-8 text-gray-600 font-medium">
          <Link href="#features" className="hover:text-blue-600">Features</Link>
          <Link href="#analytics" className="hover:text-blue-600">Analytics</Link>
          <Link href="#about" className="hover:text-blue-600">About</Link>
               {session && (
              <Link
                href={`/dashboard/${session?.user?.role?.toLowerCase()}`}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                  pathname.startsWith("/dashboard")
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-700 hover:bg-blue-600 hover:text-white"
                }`}
              >
                Dashboard
              </Link>
            )}
        </div>

        {/* Auth Buttons */}
        <div className="flex gap-3">
          <Link
            href="/login"
            className="px-4 py-2 rounded-full border border-blue-600 text-blue-600 hover:bg-blue-50"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
}
