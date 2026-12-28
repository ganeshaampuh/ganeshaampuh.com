import type { Instrumentation } from "next";

// Server-side error reporting. The runtime check keeps the Node SDK out of
// any edge bundle.
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    await import("@/lib/error-reporting-server");
  }
}

export const onRequestError: Instrumentation.onRequestError = async (...args) => {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { reportRequestError } = await import("@/lib/error-reporting-server");
    await reportRequestError(...args);
  }
};
