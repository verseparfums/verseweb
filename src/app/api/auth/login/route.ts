import { NextResponse } from "next/server";
import { createSession, setSessionCookie, validateOwnerCredentials } from "@/lib/auth";
import { loginSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const json = await request.json();
  const parsed = loginSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json({ error: "Datos invalidos" }, { status: 400 });
  }

  const valid = await validateOwnerCredentials(parsed.data);
  if (!valid) {
    return NextResponse.json({ error: "Credenciales invalidas" }, { status: 401 });
  }

  const token = await createSession({
    email: parsed.data.email,
    role: "owner",
  });

  await setSessionCookie(token);

  return NextResponse.json({ ok: true });
}
