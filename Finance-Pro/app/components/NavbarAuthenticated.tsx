"use client";

import { useSession } from "next-auth/react";
import Navbar from "./navbar";

export default function NavbarAuthenticated() {
  const { status } = useSession();

  return (
    <>
      {status === "authenticated" && <Navbar />}
    </>
  );
}
