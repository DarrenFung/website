// Umami analytics. The tracker loads only when both env vars are set at build
// time (e.g. in Netlify's site settings), so local and preview builds stay clean.
export const umami = {
  scriptUrl: process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL,
  websiteId: process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID,
  // Only count traffic on the real domain, never deploy previews or localhost.
  domains: "darrenfung.ca,www.darrenfung.ca",
} as const;

type UmamiTracker = { track: (event: string, data?: Record<string, unknown>) => void };

// Safe to call whether or not the tracker loaded (ad blockers, env unset).
export function trackEvent(event: string, data?: Record<string, unknown>) {
  (window as Window & { umami?: UmamiTracker }).umami?.track(event, data);
}
