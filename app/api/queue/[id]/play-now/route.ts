import { NextRequest, NextResponse } from "next/server";
import { playQueueItemNow } from "@/lib/karaoke-store";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const state = playQueueItemNow(Number(id), req.headers.get("host"));
  if (!state) {
    return NextResponse.json({ error: "Turno no encontrado" }, { status: 404 });
  }
  return NextResponse.json(state);
}
