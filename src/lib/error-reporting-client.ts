import { captureException, init } from "@sentry/browser";
import { reportingOptions } from "@/lib/error-reporting";

// Always load this file with `import()`, so the SDK stays out of the startup
// bundle. Loading it starts the SDK; outside a production build it sends nothing.
init({
  ...reportingOptions,
  // GlitchTip has no session support and rejects session envelopes.
  integrations: (defaults) =>
    defaults.filter((integration) => integration.name !== "BrowserSession"),
});

export { captureException };
