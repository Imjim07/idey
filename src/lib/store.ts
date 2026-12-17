import "server-only";
import { appendFile, mkdir } from "node:fs/promises";

/**
 * Inserts one row through Supabase's REST API. Throws if the row was not saved,
 * so a caller can never report success for a lost sign-up.
 */
export async function insertRow(table: "waitlist" | "page_views", row: Record<string, unknown>) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;

  if (!url || !key) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("SUPABASE_URL and SUPABASE_SECRET_KEY are not set");
    }
    // Local development without a database: keep rows in .data/.
    await mkdir(".data", { recursive: true });
    await appendFile(`.data/${table}.jsonl`, `${JSON.stringify(row)}\n`);
    return;
  }

  const response = await fetch(`${url}/rest/v1/${table}`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(row),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) {
    throw new Error(`Saving to ${table} failed: ${response.status} ${await response.text()}`);
  }
}
