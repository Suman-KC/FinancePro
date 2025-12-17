"use client";

import Image from "next/image";
import React from "react";
import { FaChartLine, FaPiggyBank, FaWallet } from "react-icons/fa";
import LoginPage from "./(auth)/login/page";
export default function HomePage() {
  const features = [
    { icon: <FaChartLine size={40} />, title: "Track Investments", description: "Monitor your stocks, funds, and assets in real-time." },
    { icon: <FaPiggyBank size={40} />, title: "Manage Savings", description: "Easily track and grow your savings efficiently." },
    { icon: <FaWallet size={40} />, title: "Expense Control", description: "Keep a close eye on your daily expenses." },
  ];

  return (
    <div className="min-h-screen flex flex-col">

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 mt-12 grid md:grid-cols-2 gap-8 items-center">
        {/* Left Text */}
        <div className="flex flex-col justify-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">Take Control of Your Finances</h2>
          <p className="text-gray-700 text-lg md:text-xl">Track, manage, and optimize your money effortlessly with FinancePro.</p>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg w-max hover:bg-blue-700 transition">Get Started</button>
        </div>

        {/* Right Image */}
        <div className="flex justify-center md:justify-end">
          <div className="w-80 h-180 md:w-96 md:h-96 relative rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/image/image.png"
              alt="hero"
              fill
              style={{ objectFit: "contain" }}
              className="scale-200"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-8 bg-white text-center">
        <h3 className="text-3xl font-bold mb-12">Why Choose FinancePro?</h3>
        <div className="grid md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center p-6 border rounded-lg shadow-md hover:shadow-xl transition">
              <div className="mb-4 text-blue-600">{feature.icon}</div>
              <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
