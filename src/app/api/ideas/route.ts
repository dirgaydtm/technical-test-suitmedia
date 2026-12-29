import type { NextRequest } from "next/server";
import { fetchIdeas } from "@/features/ideas/fetch-ideas";
import { parseIdeasParams } from "@/features/ideas/params";

export async function GET(request: NextRequest) {
  const params = parseIdeasParams(request.nextUrl.searchParams);

  try {
    return Response.json(await fetchIdeas(params), {
      headers: { "Cache-Control": "public, s-maxage=60" },
    });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Could not load ideas" }, { status: 502 });
  }
}
