import { NextResponse } from "next/server";
import { trackEvent } from "@/lib/analytics";
import { trackEventSchema } from "@/lib/validators";

export async function POST(request: Request) {
  let json: unknown;

  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Payload invalido" }, { status: 400 });
  }

  const parsed = trackEventSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json({ error: "Payload invalido" }, { status: 400 });
  }

  const result = await trackEvent(parsed.data);

  if (!result.ok) {
    return NextResponse.json({ error: "No se pudo guardar evento" }, { status: 500 });
  }

  return NextResponse.json({ ok: true, leadCode: result.leadCode });
}
