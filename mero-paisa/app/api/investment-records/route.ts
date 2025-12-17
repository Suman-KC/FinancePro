import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  const {
    amount,
    units,
    price,
    action,
    investmentId,
  } = body;

  const record = await prisma.investmentRecord.create({
    data: {
      amount,
      units,
      price,
      action,
      investmentId,
    },
  });

  return NextResponse.json(record);
}
