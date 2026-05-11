// ─── Request / Response Types ─────────────────────────────────────────────────

export type Budget = "low" | "medium" | "high";
export type Interest = "adventure" | "culture" | "relaxation";

export interface ItineraryRequest {
  destination: string;
  days: string; // backend expects string
  budget: Budget;
  interests: Interest;
}

export interface ItineraryResponse {
  destination: string;
  days: string;
  budget: Budget;
  interests: Interest;
  itinerary: string[];
}

// ─── UI Types ─────────────────────────────────────────────────────────────────

export interface InterestOption {
  value: Interest;
  label: string;
  icon: string;
  description: string;
  color: string;
}

export interface FormState {
  destination: string;
  days: string;
  budget: Budget;
  interests: Interest | null;
}

export interface ApiError {
  message: string;
  status?: number;
}
