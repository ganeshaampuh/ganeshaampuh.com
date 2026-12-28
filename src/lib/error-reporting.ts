import type { ErrorEvent } from "@sentry/browser";

// Error reporting to the self-hosted GlitchTip (Sentry-compatible), shared by
// the browser and the server. Errors only: no tracing, replay, logs or
// breadcrumbs. The DSN is public by design; it can only submit events.
// `||`, not `??`: an unset CI secret arrives as an empty string.
const dsn =
  process.env.NEXT_PUBLIC_GLITCHTIP_DSN ||
  "https://1f11bc1381a546c8bdcdb08deee982ac@ingest.ganeshaampuh.online/1";

// Error messages can quote data (a form value, an email, a token).
function scrubText(text: string): string {
  return text
    // JSON.parse errors quote the text they failed on.
    .replace(/(\.\.\.)?"[\s\S]*"(\.\.\.)? is not valid JSON/g, "[data] is not valid JSON")
    .replace(/JSON Parse error: [\s\S]*/g, "JSON Parse error")
    .replace(/: "[^"]*"/g, ': "[value]"')
    .replace(/(https?:\/\/[^\s?#"']+)[?#][^\s"']*/g, "$1")
    .replace(/[^\s@"'(<=]+@[^\s@"')>]+\.[a-z]{2,}/gi, "[email]")
    .replace(/\beyJ[\w.-]+/g, "[token]")
    .replace(/\b(Bearer|Basic) \S+/gi, "$1 [token]")
    .replace(/\b[0-9a-f]{8}-[0-9a-f-]{27}\b/gi, "[id]")
    .replace(/\d[\d.,]{4,}/g, "[number]");
}

const withoutQuery = (url: string) => url.split(/[?#]/)[0];

// Last step before an event leaves. Keeps the error, its stack, the page
// address without its query, and the browser version. Drops everything else
// that could carry personal data: cookies, headers, bodies, user, extras.
export function scrubEvent(event: ErrorEvent): ErrorEvent {
  const url = event.request?.url;
  const userAgent = event.request?.headers?.["User-Agent"];
  event.request = url
    ? {
        url: withoutQuery(url),
        ...(userAgent ? { headers: { "User-Agent": userAgent } } : {}),
      }
    : undefined;

  delete event.breadcrumbs;
  delete event.user;
  delete event.extra;
  delete event.server_name;

  if (event.message) event.message = scrubText(event.message);
  for (const exception of event.exception?.values ?? []) {
    if (exception.value) exception.value = scrubText(exception.value);
    for (const frame of exception.stacktrace?.frames ?? []) {
      if (frame.filename) frame.filename = withoutQuery(frame.filename);
      if (frame.abs_path) frame.abs_path = withoutQuery(frame.abs_path);
    }
  }
  return event;
}

export const reportingOptions = {
  dsn,
  // `next dev` never reports, and neither does `next build` itself.
  enabled:
    process.env.NODE_ENV === "production" &&
    process.env.NEXT_PHASE !== "phase-production-build",
  environment: "production",
  sendDefaultPii: false,
  sendClientReports: false,
  maxBreadcrumbs: 0,
  beforeSend: scrubEvent,
};
