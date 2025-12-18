import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/Auth";

/* =======================
   GET – Fetch user transactions
======================= */
export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const transactions = await prisma.transaction.findMany({
    where: {
      userId: session.user.id,
    },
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

/* =======================
   POST – Create transaction
======================= */
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { amount, type, accountId, categoryId, description } = body;

  const transaction = await prisma.transaction.create({
    data: {
      amount,
      type,
      userId: session.user.id,
      accountId,
      categoryId,
      description,
    },
  });

  return NextResponse.json(transaction, { status: 201 });
}

/* =======================
   PUT – Update transaction
======================= */
export async function PUT(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const {
    id,
    amount,
    type,
    accountId,
    categoryId,
    description,
    date, // 👈 NEW
  } = body;

  if (!id) {
    return NextResponse.json(
      { error: "Transaction ID required" },
      { status: 400 }
    );
  }

  // 🔒 Ensure ownership
  const existing = await prisma.transaction.findFirst({
    where: {
      id,
      userId: session.user.id,
    },
  });

  if (!existing) {
    return NextResponse.json(
      { error: "Transaction not found" },
      { status: 404 }
    );
  }

  const updated = await prisma.transaction.update({
    where: { id },
    data: {
      amount,
      type,
      accountId,
      categoryId,
      description,
      createdAt: date ? new Date(date) : existing.createdAt, // 👈 UPDATE DATE
    },
  });

  return NextResponse.json(updated);
}

/* =======================
   DELETE – Delete transaction
======================= */
export async function DELETE(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get("id"));

  if (!id) {
    return NextResponse.json(
      { error: "Transaction ID required" },
      { status: 400 }
    );
  }

  const existing = await prisma.transaction.findFirst({
    where: {
      id,
      userId: session.user.id,
    },
  });

  if (!existing) {
    return NextResponse.json(
      { error: "Transaction not found" },
      { status: 404 }
    );
  }

  await prisma.transaction.delete({
    where: { id },
  });

  return NextResponse.json({ success: true });
}
