import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import type { User } from "next-auth";
export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
  name: "Credentials",
  credentials: {
    email: { label: "Email", type: "email" },
    password: { label: "Password", type: "password" },
  },
async authorize(
  credentials
): Promise<User | null> {
  if (!credentials) return null;

    const { email, password } = credentials as {
      email: string;
      password: string;
    };

    if (!email || !password) return null;
  // ✅ PLAIN PASSWORD CHECK
  
    const user = await prisma.user.findUnique({
      where: { email },
    });
    console.log(user?.password);
    console.log(password);
if (user?.password !== password) {
    return null;
  }

    if (!user) return null;

    return {
      id: Number(user.id),
      email: user.email,
      name: user.name,
      role: user.role,
    };
  },
}),
  ],

  session: {
    strategy: "jwt",
  },
callbacks: {
  async jwt({ token, user }) {
    // Runs on login (when user exists)
    if (user) {
      token.sub = String(user.id);     // ✅ store id in sub
      (token as any).role = (user as any).role;
    }
    return token;
  },

  async session({ session, token }) {
    // Runs on every request to build session
    if (session.user) {
      (session.user as any).id = Number(token.sub); // ✅ Int for Prisma
      (session.user as any).role = (token as any).role;
    }
    return session;
  },
},

};
