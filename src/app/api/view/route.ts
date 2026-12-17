import { insertRow } from "@/lib/store";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (typeof body?.path !== "string" || !body.path.startsWith("/")) {
    return new Response(null, { status: 400 });
  }
  const source = typeof body.source === "string" && body.source ? body.source.slice(0, 100) : null;
  try {
    await insertRow("page_views", { path: body.path.slice(0, 200), source });
  } catch (error) {
    console.error(error);
  }
  return new Response(null, { status: 204 });
}
