import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  const { name, balance, userId } = body;

  const account = await prisma.account.create({
    data: {
      name,
      balance,
      userId,
    },
  });

  return NextResponse.json(account);
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = Number(searchParams.get("userId"));

  const accounts = await prisma.account.findMany({
    where: { userId },
    include: {
      transactions: true,
    },
  });

  return NextResponse.json(accounts);
}
