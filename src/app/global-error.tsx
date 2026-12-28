"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    import("@/lib/error-reporting-client")
      .then(({ captureException }) => captureException(error))
      .catch(() => {});
  }, [error]);

  // Replaces the whole site, root layout included, so only inline styles work here.
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", margin: 0, padding: "4rem 1.5rem", textAlign: "center" }}>
        <h1 style={{ fontSize: "1.5rem" }}>Something went wrong</h1>
        <p>The page failed to load. Please try again.</p>
        <button onClick={reset} style={{ minHeight: 44, padding: "0 1.5rem", border: 0, borderRadius: 8, background: "#000", color: "#fff", fontSize: "1rem", fontWeight: 600, cursor: "pointer" }}>
          Try again
        </button>
      </body>
    </html>
  );
}
