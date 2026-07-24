/**
 * Named tracking helpers (PLACEHOLDERS).
 *
 * These are the functions the UI calls. They give every interaction a stable,
 * self-documenting name and a typed payload. None of them talk to Google
 * Analytics or GTM directly — they all funnel through `dispatch()` in
 * `tracking.ts`, which is where the real provider wiring will live later.
 */
import { dispatch } from "./tracking";
import type {
  BookDemoParams,
  ContactFormParams,
  CtaClickParams,
  DownloadParams,
  FranchiseParams,
  NewsletterParams,
  PageViewParams,
  PhoneClickParams,
  SearchParams,
  VideoParams,
} from "./types";

/** Fires when a page (or virtual route) is viewed. */
export function trackPageView(params: PageViewParams): void {
  dispatch("page_view", params);
}

/** Fires when a user starts / progresses / completes the Book Demo flow. */
export function trackBookDemo(params: BookDemoParams = {}): void {
  dispatch("book_demo", params);
}

/** Fires when the contact form is submitted. */
export function trackContactForm(params: ContactFormParams = {}): void {
  dispatch("contact_form", params);
}

/** Fires when a user clicks a `tel:` phone link. */
export function trackPhoneClick(params: PhoneClickParams): void {
  dispatch("phone_click", params);
}

/** Fires when the franchise enquiry form is submitted. */
export function trackFranchise(params: FranchiseParams = {}): void {
  dispatch("franchise", params);
}

/** Fires when a user searches (e.g. Find a Centre). */
export function trackSearch(params: SearchParams): void {
  dispatch("search", params);
}

/** Fires when a downloadable asset (brochure, PDF) is requested. */
export function trackDownload(params: DownloadParams): void {
  dispatch("download", params);
}

/** Fires on video interactions (play / pause / complete). */
export function trackVideo(params: VideoParams): void {
  dispatch("video", params);
}

/** Fires when a user subscribes to the newsletter. */
export function trackNewsletterSignup(params: NewsletterParams = {}): void {
  dispatch("newsletter_signup", params);
}

/** Generic call-to-action click, useful for buttons that aren't covered above. */
export function trackCtaClick(params: CtaClickParams): void {
  dispatch("cta_click", params);
}
