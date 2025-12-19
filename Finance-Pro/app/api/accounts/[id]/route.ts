import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/Auth";
import { prisma } from "@/lib/prisma";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> } // ✅ PROMISE
) {
  try {
    // ✅ Await params (CRITICAL)
    const { id } = await params;
    console.log("RAW id:", id);

    if (!id) {
      return NextResponse.json(
        { error: "Invalid account id" },
        { status: 400 }
      );
    }

    const accountId = Number(id);
    console.log("Parsed accountId:", accountId);

    if (!Number.isInteger(accountId)) {
      return NextResponse.json(
        { error: "Invalid account id" },
        { status: 400 }
      );
    }

    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const userId = Number(session.user.id);

    // ✅ Ownership check
    const account = await prisma.account.findFirst({
      where: {
        id: accountId,
        userId,
      },
      select: { id: true },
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
  } catch (error) {
    console.error("DELETE /api/accounts/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete account" },
      { status: 500 }
    );
  }
}
