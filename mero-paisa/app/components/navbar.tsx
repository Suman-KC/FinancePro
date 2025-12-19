"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isLoggedIn = status === "authenticated";

  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="text-2xl font-extrabold text-blue-600">
          FinancePro
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10 text-sm font-medium text-gray-600">
          <Link href="/features" className="hover:text-blue-600 transition">
            Features
          </Link>
          <Link href="/analytics" className="hover:text-blue-600 transition">
            Analytics
          </Link>
          <Link href="/about" className="hover:text-blue-600 transition">
            About
          </Link>

          {isLoggedIn && (
            <Link
              href={`/dashboard/${session?.user?.role?.toLowerCase()}`}
              className={`px-5 py-2 rounded-full transition ${
                pathname.startsWith("/dashboard")
                  ? "bg-blue-600 text-white shadow"
                  : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
              }`}
            >
              Dashboard
            </Link>
          )}
        </div>

        {/* Desktop Auth */}
        <div className="hidden md:flex items-center gap-3">
          {!isLoggedIn ? (
            <>
              <Link
                href="/login"
                className="px-4 py-2 rounded-full text-blue-600 border border-blue-600 hover:bg-blue-50 transition"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="px-4 py-2 rounded-full text-red-600 hover:bg-red-50 transition"
            >
              Logout
            </button>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-700 text-2xl"
        >
          ☰
        </button>
      </div>

      {/* 🌟 Mobile Menu – WOW Version */}
      {open && (
        <div className="md:hidden px-6 pb-6">
          <div className="bg-white rounded-2xl shadow-lg border p-6 space-y-5 text-gray-700">

            {/* Links */}
            <Link
              href="/features"
              onClick={() => setOpen(false)}
              className="block font-medium hover:text-blue-600"
            >
              Features
            </Link>
            <Link
              href="/analytics"
              onClick={() => setOpen(false)}
              className="block font-medium hover:text-blue-600"
            >
              Analytics
            </Link>
            <Link
              href="/about"
              onClick={() => setOpen(false)}
              className="block font-medium hover:text-blue-600"
            >
              About
            </Link>

            {/* Divider */}
            <div className="h-px bg-gray-200" />

            {/* Auth Section */}
            {!isLoggedIn ? (
              <div className="flex flex-col gap-3">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="w-full text-center px-4 py-2 rounded-full border border-blue-600 text-blue-600 hover:bg-blue-50 transition"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="w-full text-center px-4 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
                >
                  Sign Up
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                <Link
                  href={`/dashboard/${session?.user?.role?.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="block w-full text-center px-4 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
                >
                  Dashboard
                </Link>

                <button
                  onClick={() => {
                    setOpen(false);
                    signOut({ callbackUrl: "/" });
                  }}
                  className="w-full text-center px-4 py-2 rounded-full text-red-600 hover:bg-red-50 transition"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
