import { NextRequest } from "next/server";
import { buildPublicState, subscribeStore } from "@/lib/karaoke-store";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const host = req.headers.get("host");
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    start(controller) {
      const send = (data: unknown) => {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));
      };

      send(buildPublicState(host));
      const unsubscribe = subscribeStore((state) => send(state));
      const ticker = setInterval(() => send(buildPublicState(host)), 1000);

      req.signal.addEventListener("abort", () => {
        clearInterval(ticker);
        unsubscribe();
        controller.close();
      });
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
