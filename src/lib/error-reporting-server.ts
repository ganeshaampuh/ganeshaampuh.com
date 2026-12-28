import * as Sentry from "@sentry/node";
import type { Instrumentation } from "next";
import { reportingOptions } from "@/lib/error-reporting";

Sentry.init({
  ...reportingOptions,
  // Named one by one: the defaults also hook into every HTTP request and read
  // its headers and body, which must never be collected.
  defaultIntegrations: false,
  integrations: [
    Sentry.eventFiltersIntegration(),
    Sentry.functionToStringIntegration(),
    Sentry.linkedErrorsIntegration(),
    Sentry.contextLinesIntegration(),
    Sentry.nodeContextIntegration(),
    Sentry.onUncaughtExceptionIntegration(),
    Sentry.onUnhandledRejectionIntegration(),
  ],
  skipOpenTelemetrySetup: true,
  registerEsmLoaderHooks: false,
});

// Only the route pattern (`/blog/[slug]`) and method are attached. The request
// itself (address with query, cookies, headers) is left out on purpose.
export const reportRequestError: Instrumentation.onRequestError = async (
  error,
  request,
  context,
) => {
  Sentry.captureException(error, {
    tags: {
      route: context.routePath,
      routeType: context.routeType,
      method: request.method,
    },
  });
  await Sentry.flush(2000);
};
