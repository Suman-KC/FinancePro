"use client";

import Image from "next/image";
import NavbarAuthenticated from "../components/NavbarAuthenticated";
export default function AboutPage() {
  return (
    <main className="bg-white">
      {/* ================= HERO / ABOUT ================= */}
      <NavbarAuthenticated/>
      <section className="max-w-7xl mx-auto px-6 pt-14">
        <div className="bg-gray-200 rounded-3xl p-10 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-semibold text-blue-900 mb-4">
              About FinancePro
            </h1>
            <p className="text-dark-900 leading-relaxed text-base">
              FinancePro is a modern personal finance platform designed to help individuals track income, expenses, and investments with clarity and confidence. Our goal is to simplify money management through intuitive design, powerful analytics, and secure data handling.
            </p>
          </div>

          <div className="flex justify-center">
            <Image
              src="/image/image-1.png"
              alt="Finance analytics illustration"
              width={420}
              height={320}
              className="rounded-xl"
            />
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          <div className="bg-white rounded-2xl shadow-md p-8">
            <div className="w-10 h-10 flex items-center justify-center bg-blue-100 rounded-lg mb-4">📊</div>
            <h3 className="text-lg font-semibold text-blue-900 mb-2">Our Mission</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              To empower users with simple yet powerful tools to understand spending habits, grow savings, and make smarter financial decisions.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-8">
            <div className="w-10 h-10 flex items-center justify-center bg-blue-100 rounded-lg mb-4">🎯</div>
            <h3 className="text-lg font-semibold text-blue-900 mb-2">Our Vision</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              To become a trusted financial companion that brings transparency, control, and confidence to personal finance for everyone.
            </p>
          </div>
        </div>
      </section>

      {/* ================= STORY ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-xl font-semibold text-center text-blue-900 mb-12">Our Story</h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-xl font-semibold text-blue-900 mb-4">Why FinancePro Was Built</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              FinancePro started with a simple problem: managing money is often confusing, fragmented, and time-consuming. Existing tools were either too complex or lacked meaningful insights.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">
              Built by developers with a passion for financial clarity, FinancePro focuses on usability, accuracy, and actionable insights to help users stay in control of their finances.
            </p>
          </div>

          <Image
            src="/image/feature-1.png"
            alt="People reviewing financial data"
            width={520}
            height={360}
            className="rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* ================= VALUES ================= */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-xl font-semibold text-center text-blue-900">Our Values</h2>
          <p className="text-center text-gray-500 text-sm mt-2 mb-12">
            The principles that guide FinancePro
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white shadow-md rounded-2xl p-8 text-center">
              <div className="w-10 h-10 mx-auto bg-blue-100 rounded-lg flex items-center justify-center mb-4">🔐</div>
              <h4 className="font-semibold text-blue-900 mb-2">Security First</h4>
              <p className="text-gray-600 text-sm">
                We prioritize data privacy and secure financial information at every level.
              </p>
            </div>

            <div className="bg-white shadow-md rounded-2xl p-8 text-center">
              <div className="w-10 h-10 mx-auto bg-blue-100 rounded-lg flex items-center justify-center mb-4">📈</div>
              <h4 className="font-semibold text-blue-900 mb-2">Clarity & Insights</h4>
              <p className="text-gray-600 text-sm">
                Clear visualizations and analytics help users understand where their money goes.
              </p>
            </div>

            <div className="bg-white shadow-md rounded-2xl p-8 text-center">
              <div className="w-10 h-10 mx-auto bg-blue-100 rounded-lg flex items-center justify-center mb-4">⚙️</div>
              <h4 className="font-semibold text-blue-900 mb-2">Simplicity</h4>
              <p className="text-gray-600 text-sm">
                Finance should be easy to manage — no clutter, no confusion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= IMPACT ================= */}
      <section className="bg-gray-200 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-xl font-semibold text-blue-900 mb-2">Our Impact</h2>
          <p className="text-gray-600 text-sm mb-10">Helping users make smarter financial decisions</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <p className="text-3xl font-bold">100K+</p>
              <p className="text-sm text-blue-600">Transactions Tracked</p>
            </div>
            <div>
              <p className="text-3xl font-bold">25K+</p>
              <p className="text-sm text-blue-600">Active Users</p>
            </div>
            <div>
              <p className="text-3xl font-bold">10+</p>
              <p className="text-sm text-blue-600">Countries</p>
            </div>
            <div>
              <p className="text-3xl font-bold">98%</p>
              <p className="text-sm text-blue-600">User Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TEAM ================= */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-xl font-bold text-blue-900">Meet Our Team</h2>
          <p className="text-gray-500 text-sm mt-2 mb-12">
            The people building FinancePro
          </p>

          <div className="grid md:grid-cols-3 gap-10">
           
            {["Basanta(Co-Founder)", "Victor(CEO)", "Himal(Managing-Director)"].map((name, i) => (
              <div key={i} className="flex flex-col items-center">

<div className="w-32 h-32 rounded-full overflow-hidden flex items-center justify-center bg-gray-100">
  <Image
    src={`/image/team-${i + 1}.jpg`}
    alt={name}
    width={140}
    height={140}
    className="object-cover"
  />
</div>

                <p className="font-semibold text-blue-900">{name}</p>
                <p className="text-sm text-dark-500">FinancePro Team</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

