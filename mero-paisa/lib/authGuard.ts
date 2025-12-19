// lib/authGuard.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "./Auth";

export type AuthGuardResult =
  | { ok: true; session: any }
  | { ok: false; response: NextResponse };

// Reusable authentication + role guard
export async function authGuard(
  req: NextRequest,
  allowedRoles?: string[] // e.g. ["ADMIN"], ["TEACHER"]
): Promise<AuthGuardResult> {
  const session = await getServerSession(authOptions);

  // 🔒 Not logged in
  if (!session || !session.user) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      ),
    };
  }

  // 🔐 Role-based access control
  if (
    allowedRoles &&
    (!session.user.role || !allowedRoles.includes(session.user.role))
  ) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Forbidden: Insufficient role" },
        { status: 403 }
      ),
    };
  }

  // ✅ Access granted
  return { ok: true, session };
}
