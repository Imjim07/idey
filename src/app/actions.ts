"use server";

import { after } from "next/server";
import { notifySignUp } from "@/lib/notify";
import { insertRow } from "@/lib/store";
import { validate, type WaitlistState } from "@/lib/waitlist";

export async function joinWaitlist(_previous: WaitlistState, form: FormData): Promise<WaitlistState> {
  // Hidden field that people never see. Bots fill it in.
  if (form.get("website")) return { status: "done" };

  const result = validate(form);
  if ("errors" in result) return { status: "error", ...result };

  try {
    await insertRow("waitlist", result.entry);
  } catch (error) {
    console.error(error);
    return {
      status: "error",
      message: "We couldn’t save your details. Nothing was sent. Please try again in a minute.",
      values: { ...result.entry, size: String(result.entry.size) },
    };
  }

  // The sign-up is already saved, so a failed alert must not fail the form.
  after(() => notifySignUp(result.entry).catch(console.error));
  return { status: "done" };
}
