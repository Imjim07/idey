"use client";

import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import { joinWaitlist } from "@/app/actions";
import { FIELDS, ORG_TYPES, validate, type Field, type WaitlistState } from "@/lib/waitlist";

const INPUT =
  "block min-h-12 w-full rounded-input border border-fog bg-mist px-4 text-[16px] text-carbon aria-invalid:border-danger";

export function WaitlistForm() {
  // The form posts straight to the server if JavaScript hasn't loaded yet.
  // Once it has, `submit` takes over so a dropped connection keeps what was typed.
  const [posted, formAction] = useActionState(joinWaitlist, { status: "idle" });
  const [local, setLocal] = useState<WaitlistState | null>(null);
  const [pending, startTransition] = useTransition();
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const state = local ?? posted;

  useEffect(() => {
    if (state.status === "done") done.current?.focus();
    const firstError = FIELDS.find((field) => state.errors?.[field]);
    if (firstError) form.current?.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus();
  }, [state]);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    const result = validate(data);
    if ("errors" in result) {
      setLocal({ status: "error", ...result });
      return;
    }
    startTransition(async () => {
      let next: WaitlistState;
      try {
        next = await joinWaitlist({ status: "idle" }, data);
      } catch {
        next = {
          status: "error",
          message: "We couldn’t reach Idey. Check your connection and try again. Your answers are still here.",
        };
      }
      startTransition(() => setLocal(next));
    });
  }

  if (state.status === "done") {
    return (
      <div ref={done} tabIndex={-1} role="status" className="rounded-card border border-fog bg-paper p-5 sm:p-8">
        <p className="text-heading-sm">You’re on the waitlist.</p>
        <p className="mt-2 text-graphite">We’ll message you on WhatsApp to talk about your site and the pilot.</p>
      </div>
    );
  }

  const field = (name: Field) => ({
    id: name,
    name,
    defaultValue: state.values?.[name],
    "aria-required": true,
    "aria-invalid": state.errors?.[name] ? true : undefined,
    "aria-describedby": state.errors?.[name] ? `${name}-error` : undefined,
    className: INPUT,
  });

  return (
    <form
      ref={form}
      action={formAction}
      onSubmit={submit}
      noValidate
      className="grid gap-5 rounded-card border border-fog bg-paper p-5 sm:grid-cols-2 sm:p-8"
    >
      <Row name="name" label="Full name" error={state.errors?.name}>
        <input {...field("name")} autoComplete="name" maxLength={200} />
      </Row>
      <Row name="role" label="Your role" error={state.errors?.role}>
        <input {...field("role")} autoComplete="organization-title" maxLength={200} />
      </Row>
      <Row name="organisation" label="Organisation name" error={state.errors?.organisation}>
        <input {...field("organisation")} autoComplete="organization" maxLength={200} />
      </Row>
      <Row name="type" label="Type of organisation" error={state.errors?.type}>
        <select {...field("type")}>
          <option value="">Choose one</option>
          {ORG_TYPES.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </Row>
      <Row name="size" label="Number of staff (or houses, for an estate)" error={state.errors?.size}>
        <input {...field("size")} inputMode="numeric" autoComplete="off" maxLength={10} />
      </Row>
      <Row name="whatsapp" label="WhatsApp number" error={state.errors?.whatsapp}>
        <input {...field("whatsapp")} type="tel" autoComplete="tel" maxLength={30} />
      </Row>

      <div hidden>
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2">
        <p className="text-caption text-graphite">
          By joining, you agree that we can message you on WhatsApp about the pilot. We only use your details for that,
          and we never sell them.
        </p>
        <p role="alert" className="mt-3 text-label text-danger empty:hidden">{state.message}</p>
        <button type="submit" disabled={pending} className="button-primary mt-5 w-full sm:w-auto">
          {pending ? "Joining…" : "Join the pilot waitlist"}
        </button>
      </div>
    </form>
  );
}

function Row({ name, label, error, children }: { name: Field; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col">
      <label htmlFor={name} className="mb-2 text-label">{label}</label>
      <div className="mt-auto">{children}</div>
      {error && <p id={`${name}-error`} className="mt-2 text-caption text-danger">{error}</p>}
    </div>
  );
}
