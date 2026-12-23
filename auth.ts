import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
const secret = new TextEncoder().encode(process.env.AUTH_SECRET || "dev-only-change-this-secret");
export async function createSession(userId: string) {
  const token = await new SignJWT({ userId }).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime("7d").sign(secret);
  (await cookies()).set("wesal_session", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60*60*24*7 });
}
export async function currentUserId(): Promise<string | null> {
  const token = (await cookies()).get("wesal_session")?.value;
  if (!token) return null;
  try { const { payload } = await jwtVerify(token, secret); return typeof payload.userId === "string" ? payload.userId : null; }
  catch { return null; }
}