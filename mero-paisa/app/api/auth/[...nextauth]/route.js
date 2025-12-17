import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
  if (!credentials) return null;

  const { email, password } = credentials;

  console.log("LOGIN ATTEMPT:", email, password);

  const user = await prisma.user.findUnique({
    where: { email },
  });

  console.log("DB USER:", user);

  if (!user) {
    console.log("❌ No user found");
    return null;
  }

  if (user.password !== password) {
    console.log("❌ Password mismatch");
    return null;
  }

  console.log("✅ Login success");

  return {
    id: String(user.id),
    email: user.email,
    name: user.name,
    role: user.role,
  };
}
    }),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role;
      }
      return session;
    },
  },

  pages: {
    signIn: "/login",
  },

  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
