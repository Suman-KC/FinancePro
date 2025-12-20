"use client";

import { FaEnvelope } from "react-icons/fa";
import NavbarAuthenticated from "../components/NavbarAuthenticated";
export default function CareersPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 px-6 py-20">
        <NavbarAuthenticated />
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4">
            Join Our Team
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Help us build smarter financial tools that empower people to take
            control of their money and future.
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-md p-10 md:p-12 space-y-8">
          <h2 className="text-2xl font-bold text-blue-900">
            We’re Hiring!
          </h2>

          <p className="text-gray-700 leading-relaxed">
            At <span className="font-semibold">FinancePro</span>, we’re always
            looking for motivated individuals who are passionate about finance,
            technology, and problem-solving. Whether you’re a developer,
            designer, analyst, or finance enthusiast — we’d love to hear from you.
          </p>

          <h3 className="text-xl font-semibold text-blue-900">
            How to Apply
          </h3>

          <p className="text-gray-700">
            Interested in joining our team? Send your resume along with a brief
            introduction to:
          </p>

          <div className="flex items-center gap-4 bg-blue-50 p-5 rounded-2xl w-fit">
            <FaEnvelope className="text-blue-600 text-xl" />
            <a
              href="mailto:careers@financepro.com"
              className="text-blue-700 font-medium hover:underline"
            >
              careers@financepro.com
            </a>
          </div>
        </div>

        {/* Why FinancePro */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-blue-900 mb-10">
            Why FinancePro?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Feature
              title="Meaningful Impact"
              desc="Build tools that help people make better financial decisions every day."
            />
            <Feature
              title="Growth & Learning"
              desc="Work with modern technologies and continuously improve your skills."
            />
            <Feature
              title="Collaborative Culture"
              desc="Join a supportive team that values creativity, ownership, and teamwork."
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition">
      <h3 className="text-lg font-semibold text-blue-900 mb-2">
        {title}
      </h3>
      <p className="text-gray-600">{desc}</p>
    </div>
  );
}
