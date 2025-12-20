"use client";

import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import NavbarAuthenticated from "../components/NavbarAuthenticated";
export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <NavbarAuthenticated />
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4">
            Contact Us
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We’d love to hear from you. Reach out to the FinancePro team anytime.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          
          {/* Email */}
          <div className="flex items-center gap-6 bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition">
            <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-blue-100 text-blue-600 text-xl">
              <FaEnvelope />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Email</h3>
              <p className="text-gray-600 mt-1">support@financepro.com</p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-6 bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition">
            <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 text-xl">
              <FaPhoneAlt />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Phone</h3>
              <p className="text-gray-600 mt-1">+1 (555) 123-4567</p>
            </div>
          </div>

          {/* Office (Full Width) */}
          <div className="md:col-span-2 flex items-start gap-6 bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition">
            <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-purple-100 text-purple-600 text-xl mt-1">
              <FaMapMarkerAlt />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Office</h3>
              <p className="text-gray-600 mt-1">
                123 Finance Street <br />
                Toronto, ON M5V 2T6 <br />
                Canada
              </p>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-16 text-gray-500 text-sm">
          Our support team typically responds within 24 hours.
        </div>
      </div>
    </div>
  );
}
