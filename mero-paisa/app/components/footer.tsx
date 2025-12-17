

"use client";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-bold text-white">FinancePro</h3>
          <p className="text-sm mt-3">
            Smart finance tracking for expenses, investments, and profit analysis.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-white">Product</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>Dashboard</li>
            <li>Reports</li>
            <li>Investments</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white">Company</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>About</li>
            <li>Support</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white">Legal</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>
      </div>

      <div className="text-center text-sm py-4 bg-black text-gray-400">
        © 2025 FinancePro. All rights reserved.
      </div>
    </footer>
  );
}
