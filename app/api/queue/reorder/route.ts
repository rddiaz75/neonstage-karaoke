import { NextRequest, NextResponse } from "next/server";
import { reorderQueue } from "@/lib/karaoke-store";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const state = reorderQueue(
    Number(body.fromIndex),
    Number(body.toIndex),
    req.headers.get("host")
  );
  return NextResponse.json(state);
}
