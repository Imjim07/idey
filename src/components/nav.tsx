"use client";

import { useEffect, useRef, useState } from "react";
import { Wordmark } from "./wordmark";

const LINKS = [
  { href: "#places", label: "Who it’s for" },
  { href: "#how", label: "How it works" },
  { href: "#proof", label: "The record" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-3 z-10 px-3">
      <nav aria-label="Main" className="relative mx-auto max-w-[760px]">
        <div className="flex items-center justify-between gap-2 rounded-pill border border-fog bg-paper py-1.5 pr-1.5 pl-5 shadow-1">
          <a href="#top" className="flex min-h-11 items-center rounded-pill">
            <Wordmark />
          </a>
          <ul className="hidden items-center md:flex">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="flex min-h-11 items-center rounded-pill px-4 text-label underline-offset-4 hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-1">
            <button
              ref={toggle}
              type="button"
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen(!open)}
              className="min-h-11 rounded-pill px-3 text-label hover:bg-mist md:hidden"
            >
              {open ? "Close" : "Menu"}
            </button>
            <a href="#waitlist" className="button-primary px-[18px]">
              Join the pilot
            </a>
          </div>
        </div>
        <ul
          id="menu"
          hidden={!open}
          className="absolute inset-x-0 top-full mt-2 rounded-card border border-fog bg-paper p-2 shadow-2 md:hidden"
        >
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center rounded-input px-4 text-label hover:bg-mist"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
