"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { usePathname } from "next/navigation";
import { useState } from "react";

import {
  FiMenu,
  FiLogIn,
  FiLogOut,
} from "react-icons/fi";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Features", href: "/features" },
  { name: "Analytics", href: "/analytics" },
  { name: "About Us", href: "/about" },
];

export default function Navbar() {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isLoggedIn = status === "authenticated";

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <nav className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-semibold tracking-tight text-blue-600"
        >
          FinancePro
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-5 py-2 rounded-lg text-base font-medium transition ${
                isActive(link.href)
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
              }`}
            >
              {link.name}
            </Link>
          ))}

          {isLoggedIn && (
            <Link
              href={`/dashboard/${session?.user?.role?.toLowerCase()}`}
              className={`px-5 py-2 rounded-lg text-base font-medium transition ${
                pathname.startsWith("/dashboard")
                  ? "bg-blue-600 text-white"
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
                className={`flex items-center gap-2 px-5 py-2 rounded-lg text-base font-medium transition ${
                  isActive("/login")
                    ? "bg-blue-600 text-white"
                    : "border border-blue-600 text-blue-600 hover:bg-blue-50"
                }`}
              >
                <FiLogIn className="text-lg" />
                Login
              </Link>

              <Link
                href="/register"
                className={`px-5 py-2 rounded-lg text-base font-medium transition ${
                  isActive("/register")
                    ? "bg-blue-700 text-white"
                    : "bg-gray-600 text-white hover:bg-blue-700"
                }`}
              >
                Sign Up
              </Link>
            </>
          ) : (
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="flex items-center gap-2 px-5 py-2 rounded-lg text-base font-medium text-red-600 hover:bg-red-50 transition"
            >
              <FiLogOut className="text-lg" />
              Logout
            </button>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-3xl text-gray-700"
        >
          <FiMenu />
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-6 pb-6">
          <div className="bg-white rounded-xl shadow-lg border p-5 space-y-3">

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block px-5 py-3 rounded-lg text-base font-medium transition ${
                  isActive(link.href)
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 hover:bg-blue-50"
                }`}
              >
                {link.name}
              </Link>
              
            ))}
            {isLoggedIn && (
            <Link
              href={`/dashboard/${session?.user?.role?.toLowerCase()}`}
              className={`px-5 py-2 rounded-lg text-base font-medium transition ${
                pathname.startsWith("/dashboard")
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
              }`}
            >
              Dashboard
            </Link>
          )}
      
  
           
            <div className="h-px bg-gray-200 my-2" />

            {!isLoggedIn ? (
              <>
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className={`flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-base font-medium transition ${
                  isActive("/login")
                    ? "bg-blue-600 text-white"
                    : "border border-blue-600 text-blue-600 hover:bg-blue-50"
                }`}
              >
                <FiLogIn className="text-lg" />
                Login
              </Link>
                <Link
                href="/register"
                onClick={() => setOpen(false)}
                className={`flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-base font-medium transition ${
                  isActive("/register")
                    ? "bg-blue-700 text-white"
                    : "bg-gray-600 text-white hover:bg-blue-700"
                }`}
              >
                Sign Up
              </Link>
            </>
            ) : (
              <button
                onClick={() => {
                  setOpen(false);
                  signOut({ callbackUrl: "/" });
                }}
                className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-base font-medium text-red-600 hover:bg-red-50 transition"
              >
                <FiLogOut className="text-lg" />
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
