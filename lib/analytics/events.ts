/**
 * Analytics Event Taxonomy
 *
 * Defines the structure and types for all analytics events
 * used throughout the UG Cargo website.
 */

// Event categories
export type EventCategory =
  | "navigation"
  | "engagement"
  | "conversion"
  | "form"
  | "content"
  | "search"
  | "error";

// Base event interface
export interface BaseEvent {
  category: EventCategory;
  action: string;
  label?: string;
  value?: number;
  timestamp?: number;
  sessionId?: string;
}

// Navigation events
export interface PageViewEvent extends BaseEvent {
  category: "navigation";
  action: "page_view";
  label: string; // Page path
  pageTitle?: string;
  referrer?: string;
}

export interface ClickEvent extends BaseEvent {
  category: "navigation" | "engagement";
  action: "click";
  label: string; // Element identifier
  targetUrl?: string;
  elementType?: "button" | "link" | "card" | "menu";
}

// Engagement events
export interface ScrollEvent extends BaseEvent {
  category: "engagement";
  action: "scroll";
  label: string; // Page path
  value: number; // Scroll percentage (0-100)
}

export interface TimeOnPageEvent extends BaseEvent {
  category: "engagement";
  action: "time_on_page";
  label: string; // Page path
  value: number; // Time in seconds
}

export interface VideoEvent extends BaseEvent {
  category: "engagement";
  action: "video_play" | "video_pause" | "video_complete";
  label: string; // Video identifier
  value?: number; // Progress percentage
}

// Conversion events
export interface CTAClickEvent extends BaseEvent {
  category: "conversion";
  action: "cta_click";
  label: string; // CTA identifier
  ctaType: "primary" | "secondary" | "whatsapp" | "quote";
  location: string; // Where on the page
}

export interface QuoteStartEvent extends BaseEvent {
  category: "conversion";
  action: "quote_start";
}

export interface QuoteCompleteEvent extends BaseEvent {
  category: "conversion";
  action: "quote_complete";
  value?: number; // Quote value if available
}

export interface QuoteStepEvent extends BaseEvent {
  category: "conversion";
  action: "quote_step";
  label: string; // Step name
  value: number; // Step number
}

// Form events
export interface FormStartEvent extends BaseEvent {
  category: "form";
  action: "form_start";
  label: string; // Form identifier
}

export interface FormCompleteEvent extends BaseEvent {
  category: "form";
  action: "form_complete";
  label: string; // Form identifier
}

export interface FormErrorEvent extends BaseEvent {
  category: "form";
  action: "form_error";
  label: string; // Form identifier
  errorField?: string;
  errorMessage?: string;
}

// Content events
export interface ArticleViewEvent extends BaseEvent {
  category: "content";
  action: "article_view";
  label: string; // Article slug
  articleCategory?: string;
}

export interface ArticleShareEvent extends BaseEvent {
  category: "content";
  action: "article_share";
  label: string; // Article slug
  shareMethod: "twitter" | "linkedin" | "copy_link";
}

export interface ResourceDownloadEvent extends BaseEvent {
  category: "content";
  action: "resource_download";
  label: string; // Resource identifier
  resourceType?: string;
}

// Search events
export interface SearchEvent extends BaseEvent {
  category: "search";
  action: "search";
  label: string; // Search query
  searchType: "routes" | "articles" | "tracking" | "global";
  resultsCount?: number;
}

export interface SearchResultClickEvent extends BaseEvent {
  category: "search";
  action: "search_result_click";
  label: string; // Result identifier
  position?: number; // Position in results
}

// Error events
export interface ErrorEvent extends BaseEvent {
  category: "error";
  action: "error";
  label: string; // Error message or code
  errorType?: "javascript" | "api" | "validation" | "network";
  errorStack?: string;
}

// Union type of all events
export type AnalyticsEvent =
  | PageViewEvent
  | ClickEvent
  | ScrollEvent
  | TimeOnPageEvent
  | VideoEvent
  | CTAClickEvent
  | QuoteStartEvent
  | QuoteCompleteEvent
  | QuoteStepEvent
  | FormStartEvent
  | FormCompleteEvent
  | FormErrorEvent
  | ArticleViewEvent
  | ArticleShareEvent
  | ResourceDownloadEvent
  | SearchEvent
  | SearchResultClickEvent
  | ErrorEvent;

// Event creators for type safety
export const createEvent = {
  pageView: (path: string, title?: string, referrer?: string): PageViewEvent => ({
    category: "navigation",
    action: "page_view",
    label: path,
    pageTitle: title,
    referrer,
    timestamp: Date.now(),
  }),

  ctaClick: (
    ctaId: string,
    ctaType: CTAClickEvent["ctaType"],
    location: string
  ): CTAClickEvent => ({
    category: "conversion",
    action: "cta_click",
    label: ctaId,
    ctaType,
    location,
    timestamp: Date.now(),
  }),

  quoteStart: (): QuoteStartEvent => ({
    category: "conversion",
    action: "quote_start",
    timestamp: Date.now(),
  }),

  quoteComplete: (value?: number): QuoteCompleteEvent => ({
    category: "conversion",
    action: "quote_complete",
    value,
    timestamp: Date.now(),
  }),

  quoteStep: (stepName: string, stepNumber: number): QuoteStepEvent => ({
    category: "conversion",
    action: "quote_step",
    label: stepName,
    value: stepNumber,
    timestamp: Date.now(),
  }),

  scroll: (path: string, percentage: number): ScrollEvent => ({
    category: "engagement",
    action: "scroll",
    label: path,
    value: Math.round(percentage),
    timestamp: Date.now(),
  }),

  articleView: (slug: string, category?: string): ArticleViewEvent => ({
    category: "content",
    action: "article_view",
    label: slug,
    articleCategory: category,
    timestamp: Date.now(),
  }),

  articleShare: (slug: string, method: ArticleShareEvent["shareMethod"]): ArticleShareEvent => ({
    category: "content",
    action: "article_share",
    label: slug,
    shareMethod: method,
    timestamp: Date.now(),
  }),

  search: (query: string, type: SearchEvent["searchType"], resultsCount?: number): SearchEvent => ({
    category: "search",
    action: "search",
    label: query,
    searchType: type,
    resultsCount,
    timestamp: Date.now(),
  }),

  error: (message: string, type: ErrorEvent["errorType"], stack?: string): ErrorEvent => ({
    category: "error",
    action: "error",
    label: message,
    errorType: type,
    errorStack: stack,
    timestamp: Date.now(),
  }),
};
