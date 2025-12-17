import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { name, type, userId } = await req.json();

  const investment = await prisma.investment.create({
    data: {
      name,
      type,
      userId,
    },
  });

  return NextResponse.json(investment);
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = Number(searchParams.get("userId"));

  const investments = await prisma.investment.findMany({
    where: { userId },
    include: {
      records: true,
    },
  });

  return NextResponse.json(investments);
}
