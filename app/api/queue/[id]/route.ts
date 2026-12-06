import { NextRequest, NextResponse } from "next/server";
import { removeQueueItem, toggleQueueItemPause } from "@/lib/karaoke-store";

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const state = removeQueueItem(Number(id), req.headers.get("host"));
  if (!state) {
    return NextResponse.json({ error: "Turno no encontrado" }, { status: 404 });
  }
  return NextResponse.json(state);
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = await req.json().catch(() => ({}));
  const state = toggleQueueItemPause(
    Number(id),
    typeof body.paused === "boolean" ? body.paused : undefined,
    req.headers.get("host")
  );
  if (!state) {
    return NextResponse.json({ error: "Turno no encontrado" }, { status: 404 });
  }
  return NextResponse.json(state);
}
