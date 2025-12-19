import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/Auth";

/**
 * GET /api/accounts
 * Returns all accounts of logged-in user
 */
export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const userId = Number(session.user.id);

  const accounts = await prisma.account.findMany({
    where: { userId },
    orderBy: { id: "desc" },
  });

  return NextResponse.json(accounts);
}

/**
 * POST /api/accounts
 * body: { name, balance }
 * Creates a new account for logged-in user
 */
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const userId = Number(session.user.id);
  const { name, balance } = await req.json();

  if (!name || balance === undefined) {
    return NextResponse.json(
      { error: "Name and balance are required" },
      { status: 400 }
    );
  }

  const account = await prisma.account.create({
    data: {
      name,
      balance,
      userId,
    },
  });

  return NextResponse.json(account, { status: 201 });
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = Number(session.user.id);
  const accountId = Number(params.id);

  // Ensure ownership
  const account = await prisma.account.findFirst({
    where: {
      id: accountId,
      userId,
    },
  });

  if (!account) {
    return NextResponse.json(
      { error: "Account not found" },
      { status: 404 }
    );
  }

  await prisma.account.delete({
    where: { id: accountId },
  });

  return NextResponse.json({ success: true });
}