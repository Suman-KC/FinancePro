import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/Auth"; 
/**
 * TEMP: replace with session later
 */

/* =========================
   GET → fetch everything
========================= */
export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!userId) {
    return NextResponse.json({ error: "userId required" }, { status: 400 });
  }

  const investments = await prisma.investment.findMany({
    where: { userId },
    include: {
      records: {
        orderBy: { createdAt: "asc" },
      },
    },
    orderBy: { id: "desc" },
  });

  return NextResponse.json(investments);
}

/* =========================
   POST → create
========================= */
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
 const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json({ error: "userId required" }, { status: 400 });
  }

  const body = await req.json();
  const { actionType } = body;

  /* ---- CREATE INVESTMENT ---- */
// inside POST(req)

if (actionType === "CREATE_INVESTMENT") {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { name, type } = body;

  if (!name || !type) {
    return NextResponse.json(
      { error: "name and type are required" },
      { status: 400 }
    );
  }

  const investment = await prisma.investment.create({
    data: {
      name,
      type,
      userId: session.user.id,
    },
  });

  return NextResponse.json(investment, { status: 201 });
}


  /* ---- CREATE RECORD ---- */
  if (actionType === "CREATE_RECORD") {
    const { investmentId, amount, units, price, action, createdAt } = body;

    const record = await prisma.investmentRecord.create({
      data: {
        investmentId,
        amount,
        units: units || null,
        price: price || null,
        action,
        createdAt: createdAt ? new Date(createdAt) : undefined,
      },
    });

    return NextResponse.json(record, { status: 201 });
  }

  return NextResponse.json({ error: "Invalid actionType" }, { status: 400 });
}

/* =========================
   PUT → update
========================= */
export async function PUT(req: Request) {
  const body = await req.json();
  const { actionType } = body;

  /* ---- UPDATE INVESTMENT ---- */
  if (actionType === "UPDATE_INVESTMENT") {
    const { id, name, type } = body;

    const updated = await prisma.investment.update({
      where: { id },
      data: { name, type },
    });

    return NextResponse.json(updated);
  }

  /* ---- UPDATE RECORD ---- */
  if (actionType === "UPDATE_RECORD") {
    const { id, amount, units, price, action, createdAt } = body;

    const updated = await prisma.investmentRecord.update({
      where: { id },
      data: {
        amount,
        units: units ?? null,
        price: price ?? null,
        action,
        createdAt: createdAt ? new Date(createdAt) : undefined,
      },
    });

    return NextResponse.json(updated);
  }

  return NextResponse.json({ error: "Invalid actionType" }, { status: 400 });
}

/* =========================
   DELETE → delete
========================= */
export async function DELETE(req: Request) {
  const body = await req.json();
  const { actionType } = body;

  /* ---- DELETE INVESTMENT ---- */
  if (actionType === "DELETE_INVESTMENT") {
    const { id } = body;

    // delete child records first
    await prisma.investmentRecord.deleteMany({
      where: { investmentId: id },
    });

    await prisma.investment.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  }

  /* ---- DELETE RECORD ---- */
  if (actionType === "DELETE_RECORD") {
    const { id } = body;

    await prisma.investmentRecord.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: "Invalid actionType" }, { status: 400 });
}
