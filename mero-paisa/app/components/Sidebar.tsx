"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { signOut } from "next-auth/react";
import Navbar from "./navbar";
import {
  LayoutDashboard,
  Repeat,
  TrendingUp,
  User,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
      


    // IMPORTANT: full width on mobile, fixed width on desktop
    
    <div className="w-full md:w-64 md:shrink-0">
      

      {/* ============ MOBILE TOP NAV (ABOVE CONTENT) ============ */}
      <div className="md:hidden bg-slate-900 text-white border-b border-slate-800">
        <div className="flex items-center justify-between px-5 py-4">
          <span className="text-lg font-bold">💰 FinancePro</span>

          <button
            onClick={() => setOpen((v) => !v)}
            className="p-2 rounded-lg hover:bg-white/10 transition"
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Collapsible links (TOP of content, NOT overlay) */}
        {open && (
          <div className="px-4 pb-5">
            <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-4 space-y-6">
              <NavSections onNavigate={() => setOpen(false)} />

              <button
                onClick={() => {
                  setOpen(false);
                  signOut({ callbackUrl: "/" });
                }}
                className="w-full flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-300 hover:bg-red-500/10 transition"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ============ DESKTOP SIDEBAR (LEFT) ============ */}

      <aside className="hidden md:flex h-screen w-64 bg-slate-900 text-white flex-col border-r border-slate-800">
        <div className="px-6 py-5 text-xl font-bold tracking-tight">
          💰 FinancePro
        </div>

        <nav className="flex-1 px-3 space-y-6">
          <NavSections />
        </nav>

        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="m-4 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-300 hover:bg-red-500/10 transition"
        >
          <LogOut size={18} />
          Logout
        </button>
      </aside>
    </div>
  );
}

/* -----------------------------
   Shared Nav Sections
------------------------------ */
function NavSections({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <SidebarSection title="Main">
        <SidebarItem
          href="/dashboard/user"
          icon={<LayoutDashboard size={20} />}
          label="Dashboard"
          onClick={onNavigate}
        />
        <SidebarItem
          href="/dashboard/user/transactions"
          icon={<Repeat size={20} />}
          label="Transactions"
          onClick={onNavigate}
        />
        <SidebarItem
          href="/dashboard/user/investments"
          icon={<TrendingUp size={20} />}
          label="Investments"
          onClick={onNavigate}
        />
      </SidebarSection>

      <SidebarSection title="Account">
        <SidebarItem
          href="/dashboard/user/account"
          icon={<User size={20} />}
          label="My Account"
          onClick={onNavigate}
        />
        <SidebarItem
          href="/dashboard/user/settings"
          icon={<Settings size={20} />}
          label="Settings"
          onClick={onNavigate}
        />
      </SidebarSection>
    </>
  );
}

/* -----------------------------
   Item
------------------------------ */
function SidebarItem({
  href,
  icon,
  label,
  onClick,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
}) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link
      href={href}
      onClick={onClick}
      className={clsx(
        "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition",
        active
          ? "bg-indigo-600 text-white shadow"
          : "text-slate-200 hover:bg-slate-700 hover:text-white"
      )}
    >
      {icon}
      {label}
    </Link>
  );
}

/* -----------------------------
   Section
------------------------------ */
function SidebarSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <p className="px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
        {title}
      </p>
      <div className="space-y-1">{children}</div>
    </div>
  );
}
