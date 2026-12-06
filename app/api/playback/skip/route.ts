import { NextRequest, NextResponse } from "next/server";
import { skipPlayback } from "@/lib/karaoke-store";

export async function POST(req: NextRequest) {
  return NextResponse.json(skipPlayback(req.headers.get("host")));
}
