import { NextRequest, NextResponse } from "next/server";
import { addQueueItem } from "@/lib/karaoke-store";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const result = addQueueItem(
    Number(body.songId),
    String(body.singer || ""),
    String(body.table || ""),
    req.headers.get("host")
  );
  if (!result) {
    return NextResponse.json({ error: "Canción no encontrada" }, { status: 404 });
  }
  return NextResponse.json(result, { status: 201 });
}
