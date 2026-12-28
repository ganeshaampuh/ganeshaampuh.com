// Browser error reporting. Loaded as its own chunk after startup, so it does not
// slow down the first paint. The trade-off: an error in the few hundred ms
// before it loads is only reported when it crashes the page (global-error.tsx).
if (process.env.NODE_ENV === "production") {
  void import("@/lib/error-reporting-client").catch(() => {});
}
