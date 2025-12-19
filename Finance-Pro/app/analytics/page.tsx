
"use client";

import Image from "next/image";
import NavbarAuthenticated from "../components/NavbarAuthenticated";
export default function AnalyticsPage() {
  return (
    <main className="bg-white">
      {/* Hero */}
      <NavbarAuthenticated />
      <section className="max-w-7xl mx-auto px-6 pt-14">
        <div className="bg-gray-200 rounded-3xl p-10 text-center">
          <h1 className="text-3xl md:text-4xl font-semibold text-blue-900 mb-4">
            Financial Insights & Analytics
          </h1>
          <p className="text-gray-700 max-w-2xl mx-auto">
            Understand your spending patterns, income trends, and investment performance through visual analytics.
          </p>
        </div>
      </section>

      {/* Analytics Sections */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-xl font-semibold text-blue-900 mb-4">
              Expense Breakdown
            </h3>
            <p className="text-gray-600 text-sm">
              Visualize where your money goes with category-wise expense charts.
            </p>
          </div>
          <div className="bg-white shadow-lg rounded-2xl h-64 flex items-center justify-center text-gray-400">
              <Image
                       src="/image/image-1.png"
                       alt="People reviewing financial data"
                       width={520}
                       height={360}
                       className="rounded-2xl shadow-lg"
                     />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="bg-white shadow-lg rounded-2xl h-64 flex items-center justify-center text-gray-400">
               <Image
                        src="/image/feature-3.png"
                        alt="People reviewing financial data"
                        width={520}
                        height={360}
                        className="rounded-2xl shadow-lg"
                      />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-blue-900 mb-4">
              Income Trends
            </h3>
            <p className="text-gray-600 text-sm">
              Track monthly and yearly income growth over time.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-xl font-semibold text-blue-900 mb-4">
              Investment Performance
            </h3>
            <p className="text-gray-600 text-sm">
              Analyze portfolio performance and returns at a glance.
            </p>
          </div>
          <div className="bg-white shadow-lg rounded-2xl h-64 flex items-center justify-center text-gray-400">
               <Image
                        src="/image/feature-1.png"
                        alt="People reviewing financial data"
                        width={520}
                        height={360}
                        className="rounded-2xl shadow-lg"
                      />
          </div>
        </div>
      </section>

      {/* Insight Banner */}
      <section className="bg-gray-200 py-16 text-center">
        <h2 className="text-2xl font-semibold text-blue-900 mb-4">
          Data-Driven Financial Decisions
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          FinancePro analytics help you identify trends, reduce unnecessary spending, and grow savings with confidence.
        </p>
      </section>
    </main>
  );
}

