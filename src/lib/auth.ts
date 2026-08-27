import { compare } from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { env } from "@/lib/env";

const SESSION_COOKIE = "verse_session";
const encoder = new TextEncoder();

type SessionPayload = {
  email: string;
  role: "owner";
};

export async function validateOwnerCredentials(input: {
  email: string;
  password: string;
  totp?: string;
}): Promise<boolean> {
  if (input.email.toLowerCase() !== env.OWNER_EMAIL.toLowerCase()) return false;

  const passwordMatches = env.OWNER_PASSWORD_HASH
    ? await compare(input.password, env.OWNER_PASSWORD_HASH)
    : Boolean(env.OWNER_PASSWORD && input.password === env.OWNER_PASSWORD);

  if (!passwordMatches) return false;

  if (env.OWNER_TOTP_CODE && input.totp !== env.OWNER_TOTP_CODE) return false;

  return true;
}

export async function createSession(payload: SessionPayload): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("12h")
    .sign(encoder.encode(env.AUTH_SECRET));
}

export async function verifySession(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, encoder.encode(env.AUTH_SECRET));
    if (payload.role !== "owner" || typeof payload.email !== "string") return null;
    return { email: payload.email, role: "owner" };
  } catch {
    return null;
  }
}

export async function setSessionCookie(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function getSessionFromCookie(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySession(token);
}

export const authCookieName = SESSION_COOKIE;
