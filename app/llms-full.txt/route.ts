import { buildLlmsFullTxt } from "@/lib/llms";

export function GET() {
  return new Response(buildLlmsFullTxt(), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
