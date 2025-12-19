"use client";

import Link from "next/link";
import {
  FaLinkedin,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import { HiOutlineDocumentText } from "react-icons/hi";

export default function Footer() {
  return (
    <footer className="bg-gray-900">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-12 ">
        
        <div> <h3 className="text-xl font-bold hover:text-red-900  text-white">FinancePro</h3> <p className="text-sm mt-3 text-white"> Smart finance tracking for expenses, investments, and profit analysis. </p> </div>
        <div>
          <h4 className="font-semibold hover:text-red-900  text-white mb-4">Company</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/about" className="hover:text-red-900  text-white transition">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/team" className="hover:text-red-900  text-white  transition">
                Our Team
              </Link>
            </li>
            <li>
              <Link href="/careers" className="hover:text-red-900  text-white  transition">
                Careers
              </Link>
            </li>
          </ul>
        </div>

        {/* ================= Community ================= */}
        <div>
          <h4 className="font-semibold hover:text-red-900  text-white  mb-4">Community</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <FaLinkedin className="text-blue-700" />
              <Link
                href="https://www.linkedin.com"
                target="_blank"
                className="hover:text-red-900  text-white  transition"
              >
                LinkedIn
              </Link>
            </li>

            <li className="flex items-center gap-2">
              <FaInstagram className="text-pink-600" />
              <Link
                href="https://www.instagram.com"
                target="_blank"
                className="hover:text-red-900  text-white  transition"
              >
                Instagram
              </Link>
            </li>

            <li className="flex items-center gap-2">
              <FaYoutube className="text-red-600" />
              <Link
                href="https://www.youtube.com"
                target="_blank"
                className="hover:text-red-900  text-white  transition"
              >
                YouTube
              </Link>
            </li>

            <li className="flex items-center gap-2">
              <HiOutlineDocumentText className="text-gray-600" />
              <Link
                href="/blog"
                className="hover:text-red-900  text-white  transition"
              >
                Blogs
              </Link>
            </li>
          </ul>
        </div>

        {/* ================= Support ================= */}
        <div>
          <h4 className="font-semibold hover:text-red-900  text-white  mb-4">Support</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/contact" className="hover:text-red-900  text-white  transition">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-red-900  text-white  transition">
                FAQ
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t text-center py-4 text-sm hover:text-red-900  text-white ">
        © {new Date().getFullYear()} FinancePro. All rights reserved.
      </div>
    </footer>
  );
}
