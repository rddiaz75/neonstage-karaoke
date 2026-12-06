import { NextRequest, NextResponse } from "next/server";
import { buildPublicState } from "@/lib/karaoke-store";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  return NextResponse.json(buildPublicState(req.headers.get("host")), {
    headers: { "Cache-Control": "no-store" },
  });
}
