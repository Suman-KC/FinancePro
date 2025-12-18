import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: number;                // ✅ primitive number
      email?: string | null;
      name?: string | null;
      role?: string;
    };
  }

  interface User {
    id: number;                 // ✅ primitive number
    role?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    sub?: string;               // ✅ NextAuth stores userId here
    role?: string;
  }
}
