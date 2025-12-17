import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const email = "himal@gmail.com";
    const user = await prisma.user.findUnique({
    where: { email },});
    return NextResponse.json({
      success: true,
      count: user.length,
      user,
    });
  } catch (error: any) {
    console.error("DB TEST ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}
