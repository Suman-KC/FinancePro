"use client";

import NavbarAuthenticated from "../components/NavbarAuthenticated";
import {
  FiTrendingUp,
  FiDollarSign,
  FiPieChart,
  FiLayers,
  FiShield,
  FiSmartphone,
} from "react-icons/fi";

export default function FeaturesPage() {
  return (
    <main className="bg-white">
      <NavbarAuthenticated />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-14">
        <div className="bg-gray-200 rounded-3xl p-10 text-center">
          <h1 className="text-3xl md:text-4xl font-semibold text-blue-900 mb-4">
            Powerful Features for Smarter Finance
          </h1>
          <p className="text-gray-700 max-w-2xl mx-auto text-base">
            FinancePro provides everything you need to track, analyze, and improve
            your financial health in one simple platform.
          </p>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Expense Tracking",
              desc: "Log daily expenses and categorize spending effortlessly.",
              icon: <FiPieChart />,
            },
            {
              title: "Income Management",
              desc: "Track multiple income sources and understand cash flow.",
              icon: <FiDollarSign />,
            },
            {
              title: "Investment Overview",
              desc: "Monitor investments, returns, and portfolio growth.",
              icon: <FiTrendingUp />,
            },
            {
              title: "Smart Categories",
              desc: "Organize transactions with custom categories.",
              icon: <FiLayers />,
            },
            {
              title: "Secure Authentication",
              desc: "Your financial data is protected with secure login.",
              icon: <FiShield />,
            },
            {
              title: "Cross-Device Access",
              desc: "Access FinancePro from anywhere, anytime.",
              icon: <FiSmartphone />,
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white shadow-md hover:shadow-xl transition rounded-2xl p-8 text-center"
            >
              {/* Icon */}
              <div className="w-14 h-14 mx-auto mb-5 flex items-center justify-center rounded-xl bg-blue-100 text-blue-600 text-2xl">
                {item.icon}
              </div>

              <h3 className="text-lg font-semibold text-blue-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-200 py-16 text-center text-blue-900">
        <h2 className="text-2xl font-semibold mb-4">
          Take Control of Your Finances Today
        </h2>
        <p className="text-sm mb-6">
          Start tracking smarter with FinancePro.
        </p>
        <a
          href="/register"
          className="inline-block  px-6 py-3 rounded-full font-medium hover:bg-blue-900 text-white bg-gray-800 transition"
        >
          Get Started
        </a>
      </section>
    </main>
  );
}
