import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/Auth";

export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const investments = await prisma.investment.findMany({
    where: { userId: session.user.id },
    include: { records: true },
    orderBy: { id: "desc" },
  });

  return NextResponse.json(investments);
}
