import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/Auth"; // or "@/lib/auth" — must match file name

export async function GET() {
  const session = await getServerSession(authOptions);

  console.log("API SESSION:", session);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const accounts = await prisma.account.findMany({
    where: {
      userId: session.user.id, // number ✅
    },
    include: {
      transactions: true,
    },
  });

  return NextResponse.json(accounts);
}
