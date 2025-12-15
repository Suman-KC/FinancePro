// src/app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">Finance Tracker</h1>
        <p>Track expenses, investments & profit/loss</p>
        <Link
          href="/auth/login"
          className="px-4 py-2 bg-black text-white rounded"
        >
          Get Started
        </Link>
      </div>
    </main>
  );
}
