import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/Auth"; // or "@/lib/auth" — must match file name
/**
 * GET /api/dashboard/summary
 * Query params:
 *  - userId (number) [TEMP: replace with session later]
 *  - year (number)
 */
export async function GET(req: Request) {
const session = await getServerSession(authOptions);
  const userId = session?.user?.id;
const year = new Date().getFullYear();
  if (!userId) {
    return NextResponse.json(
      { error: "userId is required" },
      { status: 400 }
    );
  }

  // 📅 Date range for selected year
  const startDate = new Date(year, 0, 1);
  const endDate = new Date(year, 11, 31, 23, 59, 59);

  // =========================
  // 1️⃣ TOTAL INCOME & EXPENSE
  // =========================
  const [incomeAgg, expenseAgg] = await Promise.all([
    prisma.transaction.aggregate({
      where: {
        userId,
        type: "INCOME",
        createdAt: { gte: startDate, lte: endDate },
      },
      _sum: { amount: true },
    }),

    prisma.transaction.aggregate({
      where: {
        userId,
        type: "EXPENSE",
        createdAt: { gte: startDate, lte: endDate },
      },
      _sum: { amount: true },
    }),
  ]);

  const income = Number(incomeAgg._sum.amount || 0);
  const expense = Number(expenseAgg._sum.amount || 0);
  const net = income - expense;

  // =========================
  // 2️⃣ TRANSACTION COUNT
  // =========================
  const transactionsCount = await prisma.transaction.count({
    where: {
      userId,
      createdAt: { gte: startDate, lte: endDate },
    },
  });

  // =========================
  // 3️⃣ MONTHLY TREND
  // =========================
  const monthlyData = await prisma.transaction.findMany({
    where: {
      userId,
      createdAt: { gte: startDate, lte: endDate },
    },
    select: {
      amount: true,
      type: true,
      createdAt: true,
    },
  });

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const monthlyTrend = months.map((m) => ({
    month: m,
    income: 0,
    expense: 0,
  }));

  monthlyData.forEach((t) => {
    const m = new Date(t.createdAt).getMonth();
    const amount = Number(t.amount);

    if (t.type === "INCOME") {
      monthlyTrend[m].income += amount;
    } else {
      monthlyTrend[m].expense += amount;
    }
  });

  // =========================
  // 4️⃣ CATEGORY BREAKDOWN (EXPENSE)
  // =========================
  const categoryAgg = await prisma.transaction.groupBy({
    by: ["categoryId"],
    where: {
      userId,
      type: "EXPENSE",
      createdAt: { gte: startDate, lte: endDate },
    },
    _sum: { amount: true },
  });

  const categories = await prisma.category.findMany({
    where: {
      id: { in: categoryAgg.map((c) => c.categoryId) },
    },
  });

  const categoryBreakdown = categoryAgg.map((c) => ({
    category:
      categories.find((cat) => cat.id === c.categoryId)?.name ||
      "Unknown",
    amount: Number(c._sum.amount || 0),
  }));

  // =========================
  // FINAL RESPONSE
  // =========================
  return NextResponse.json({
    year,
    income,
    expense,
    net,
    transactionsCount,
    monthlyTrend,
    categoryBreakdown,
  });
}
