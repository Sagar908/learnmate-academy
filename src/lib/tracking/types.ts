/**
 * Tracking type definitions.
 *
 * These types describe the analytics events emitted across the site. They are
 * intentionally decoupled from any specific provider (Google Analytics 4,
 * Google Tag Manager, etc.) so the implementation can be wired up later without
 * touching the components that fire the events.
 */

/**
 * The canonical set of event names the application can emit. Keeping these in a
 * single union prevents typos and makes it trivial to map each event to a GA4
 * event or GTM trigger when analytics is connected.
 */
export type TrackingEventName =
  | "page_view"
  | "book_demo"
  | "contact_form"
  | "phone_click"
  | "franchise"
  | "search"
  | "download"
  | "video"
  | "newsletter_signup"
  | "cta_click";

/** Base shape shared by every tracking event. */
export interface BaseEventParams {
  /** Where the interaction happened, e.g. "navbar", "hero", "footer". */
  location?: string;
  /** Free-form label for extra context. */
  label?: string;
  [key: string]: unknown;
}

export interface PageViewParams extends BaseEventParams {
  path: string;
  title?: string;
}

export interface BookDemoParams extends BaseEventParams {
  course?: string;
  centre?: string;
  /** Which step of the multi-step booking flow fired the event. */
  step?: number;
}

export interface ContactFormParams extends BaseEventParams {
  subject?: string;
}

export interface PhoneClickParams extends BaseEventParams {
  phoneNumber: string;
}

export interface FranchiseParams extends BaseEventParams {
  city?: string;
  investmentRange?: string;
}

export interface SearchParams extends BaseEventParams {
  query: string;
  resultsCount?: number;
}

export interface DownloadParams extends BaseEventParams {
  fileName: string;
  fileType?: string;
}

export interface VideoParams extends BaseEventParams {
  videoTitle: string;
  action?: "play" | "pause" | "complete";
}

export interface NewsletterParams extends BaseEventParams {
  email?: string;
}

export interface CtaClickParams extends BaseEventParams {
  ctaText: string;
  href?: string;
}

/**
 * Discriminated map of every event name to its parameter type. Useful when a
 * provider adapter needs an exhaustive switch over event types.
 */
export interface TrackingEventMap {
  page_view: PageViewParams;
  book_demo: BookDemoParams;
  contact_form: ContactFormParams;
  phone_click: PhoneClickParams;
  franchise: FranchiseParams;
  search: SearchParams;
  download: DownloadParams;
  video: VideoParams;
  newsletter_signup: NewsletterParams;
  cta_click: CtaClickParams;
}

/** A fully-formed event ready to be dispatched to an analytics provider. */
export interface TrackingEvent<
  T extends TrackingEventName = TrackingEventName,
> {
  event: T;
  params: TrackingEventMap[T];
  /** Epoch milliseconds when the event was created. */
  timestamp: number;
}
