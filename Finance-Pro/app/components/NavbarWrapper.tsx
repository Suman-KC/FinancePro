"use client";

import { useSession } from "next-auth/react";
import Navbar from "./navbar";

export default function NavbarWrapper() {
  const { status } = useSession();

  // Show navbar ONLY when user is NOT logged in
  if (status === "authenticated") return null;

  return <Navbar />;
}
