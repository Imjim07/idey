"use client";

import { useEffect } from "react";

/** Counts a page view. Sets no cookie and stores nothing on the device. */
export function PageView() {
  useEffect(() => {
    // ?ref=estate-exco on a shared link shows which link people opened.
    const ref = new URLSearchParams(location.search).get("ref");
    let referrer = "";
    try {
      const host = new URL(document.referrer).host;
      if (host !== location.host) referrer = host;
    } catch {}
    navigator.sendBeacon(
      "/api/view",
      JSON.stringify({ path: location.pathname, source: ref || referrer }),
    );
  }, []);
  return null;
}
