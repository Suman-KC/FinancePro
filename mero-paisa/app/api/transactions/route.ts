import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  const {
    amount,
    type,
    userId,
    accountId,
    categoryId,
    description,
  } = body;

  const transaction = await prisma.transaction.create({
    data: {
      amount,
      type,
      userId,
      accountId,
      categoryId,
      description,
    },
  });

  return NextResponse.json(transaction);
}
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = Number(searchParams.get("userId"));

  const transactions = await prisma.transaction.findMany({
    where: { userId },
    include: {
      account: true,
      category: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(transactions);
}
