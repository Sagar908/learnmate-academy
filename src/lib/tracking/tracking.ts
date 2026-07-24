/**
 * Core tracking dispatcher (PLACEHOLDER).
 *
 * This module is the single choke-point through which every analytics event
 * flows. Right now it only logs to the console in development so you can verify
 * that events fire correctly. When you are ready to learn Google Tag Manager /
 * GA4, this is the ONLY file you need to change: push the event onto
 * `window.dataLayer` (GTM) or call `gtag()` (GA4) inside `dispatch()`.
 *
 * Nothing here connects to Google Analytics or GTM yet — by design.
 */
import type {
  TrackingEvent,
  TrackingEventMap,
  TrackingEventName,
} from "./types";

/** Toggle verbose console logging. Handy while wiring things up. */
const DEBUG = process.env.NODE_ENV !== "production";

/**
 * In-memory buffer of everything that has been tracked this session. Purely a
 * developer convenience for the demo — inspect it via `getTrackedEvents()`.
 */
const eventQueue: TrackingEvent[] = [];

/**
 * Placeholder for one-time analytics setup (loading GTM, configuring GA4, etc.).
 * Call this once from a top-level client component when you add analytics.
 */
export function initTracking(): void {
  if (DEBUG) {
    console.info(
      "[tracking] initTracking() called — analytics not connected yet.",
    );
  }
  // TODO: Inject the GTM container snippet or GA4 gtag.js here.
}

/** Whether tracking should run. Wire this to consent state later if needed. */
export function isTrackingEnabled(): boolean {
  // TODO: Respect cookie/consent preferences before returning true.
  return true;
}

/**
 * The core dispatch function. Every `trackX()` helper funnels through here.
 *
 * @param event  The canonical event name.
 * @param params Provider-agnostic parameters for the event.
 */
export function dispatch<T extends TrackingEventName>(
  event: T,
  params: TrackingEventMap[T],
): void {
  if (!isTrackingEnabled()) return;

  const payload: TrackingEvent<T> = {
    event,
    params,
    timestamp: Date.now(),
  };

  eventQueue.push(payload);

  if (DEBUG) {
    console.debug("[tracking]", event, params);
  }

  if (typeof window !== "undefined") {
    window.dataLayer = window.dataLayer || [];

    window.dataLayer.push({
      event,
      ...params,
      timestamp: payload.timestamp,
    });
  }

  // TODO (GA4):  window.gtag?.("event", event, params);
}

/** Returns a copy of every event tracked so far this session (demo helper). */
export function getTrackedEvents(): ReadonlyArray<TrackingEvent> {
  return [...eventQueue];
}

/** Clears the in-memory event buffer (demo helper). */
export function resetTrackedEvents(): void {
  eventQueue.length = 0;
}
