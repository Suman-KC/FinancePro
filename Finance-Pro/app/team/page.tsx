"use client";

import Image from "next/image";
import { FaLinkedin } from "react-icons/fa";
import NavbarAuthenticated from "../components/NavbarAuthenticated";

export default function TeamPage() {
  const team = [
    {
      name: "Basanta (Co-Founder)",
      role: "FinancePro Team",
      image: "/image/team-1.jpg",
      linkedin: "#",
    },
    {
      name: "Victor (CEO)",
      role: "FinancePro Team",
      image: "/image/team-2.jpg",
      linkedin: "#",
    },
    {
      name: "Himal (Managing-Director)",
      role: "FinancePro Team",
      image: "/image/team-3.jpg",
      linkedin: "#",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
        <NavbarAuthenticated />
      {/* ================= TEAM ================= */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          
          {/* Header */}
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900">
            Meet Our Team
          </h2>
          <p className="text-gray-500 mt-3 mb-16">
            The people building FinancePro
          </p>

          {/* Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-14">
            {team.map((member, i) => (
              <div
                key={i}
                className="flex flex-col items-center group"
              >
                {/* Image */}
                <div className="w-36 h-36 rounded-full overflow-hidden bg-gray-100 shadow-sm group-hover:shadow-md transition">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={160}
                    height={160}
                    className="object-cover w-full h-full"
                  />
                </div>

                {/* Name */}
                <p className="mt-6 font-semibold text-lg text-blue-900">
                  {member.name}
                </p>

                {/* Role */}
                <p className="text-sm text-gray-600">
                  {member.role}
                </p>

                {/* Social (Optional but clean) */}
                <a
                  href={member.linkedin}
                  target="_blank"
                  className="mt-3 text-gray-400 hover:text-blue-600 transition"
                >
                  <FaLinkedin size={18} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= EXTRA SECTION (OPTIONAL) ================= */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-2xl font-bold text-blue-900 mb-4">
            Built with Passion & Purpose
          </h3>
          <p className="text-gray-600">
            Our team is dedicated to creating simple, powerful financial tools
            that help people make better decisions and gain control over their
            financial future.
          </p>
        </div>
      </section>
    </div>
  );
}
