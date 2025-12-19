"use client";

import Image from "next/image";
import React from "react";
import { FaChartLine, FaPiggyBank, FaWallet } from "react-icons/fa";
import NavbarAuthenticated from "./components/NavbarAuthenticated";

export default function HomePage() {
  const features = [
    {
      icon: <FaChartLine size={40} />,
      title: "Track Investments",
      description: "Monitor your stocks, funds, and assets in real-time.",
    },
    {
      icon: <FaPiggyBank size={40} />,
      title: "Manage Savings",
      description: "Easily track and grow your savings efficiently.",
    },
    {
      icon: <FaWallet size={40} />,
      title: "Expense Control",
      description: "Keep a close eye on your daily expenses.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <NavbarAuthenticated />

      {/* ================= HERO SECTION ================= */}
      <section className="w-full bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 leading-tight">
              Take Control of Your <br />
              <span className="text-indigo-600">Finances</span>
            </h1>

            <p className="text-gray-700 text-lg md:text-xl max-w-xl">
              Track, manage, and optimize your money effortlessly with
              FinancePro — your all-in-one personal finance dashboard.
            </p>
         <a href="/register">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition w-max">
              Get Started
            </button>
        </a>
          </div>

          {/* Right Image */}
          <div className="relative w-full h-[280px] sm:h-[350px] md:h-[420px] lg:h-[480px]">
            <Image
              src="/image/image-1.png"
              alt="Finance dashboard preview"
              fill
              priority
              className="object-contain"
            />
          </div>
        </div>
      </section>

      {/* ================= FEATURES SECTION ================= */}
      <section className="py-20 px-6 bg-white text-center">
        <h3 className="text-3xl md:text-4xl text-blue-900 font-bold mb-14">
          Why Choose FinancePro?
        </h3>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center p-8 border rounded-2xl shadow-sm hover:shadow-lg transition"
            >
              <div className="mb-4 text-blue-600">{feature.icon}</div>
              <h4 className="text-xl font-semibold mb-2 text-blue-900">
                {feature.title}
              </h4>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
