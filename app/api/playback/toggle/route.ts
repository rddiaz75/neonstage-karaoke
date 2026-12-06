import { NextRequest, NextResponse } from "next/server";
import { togglePlayback } from "@/lib/karaoke-store";

export async function POST(req: NextRequest) {
  return NextResponse.json(togglePlayback(req.headers.get("host")));
}
