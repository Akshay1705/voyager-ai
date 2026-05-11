import axios, { AxiosError } from "axios";
import type { ItineraryRequest, ItineraryResponse, ApiError } from "@/types";

// ─── Axios instance ────────────────────────────────────────────────────────────
// Calls our own Next.js API route (/app/api/generate-itinerary/route.ts)
// which forwards to Django. This avoids all CORS issues.

const apiClient = axios.create({
  baseURL: "",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  timeout: 90_000,
});

// ─── Generate itinerary ────────────────────────────────────────────────────────

export async function generateItinerary(
  payload: ItineraryRequest
): Promise<ItineraryResponse> {
  try {
    // Hits /app/api/generate-itinerary/route.ts → Django
    const { data } = await apiClient.post<ItineraryResponse>(
      "/api/generate-itinerary",
      payload
    );
    return data;
  } catch (err) {
    const axiosErr = err as AxiosError<{ detail?: string; error?: string }>;

    const apiError: ApiError = {
      message: "Something went wrong. Please try again.",
      status: axiosErr.response?.status,
    };

    if (axiosErr.code === "ECONNABORTED") {
      apiError.message =
        "Request timed out. The AI is taking longer than usual — try again.";
    } else if (!axiosErr.response) {
      apiError.message =
        "Cannot reach the server. Make sure Next.js is running.";
    } else if (axiosErr.response.status === 503) {
      apiError.message =
        "Django backend is offline. Run: python manage.py runserver";
    } else if (axiosErr.response.data?.error) {
      apiError.message = axiosErr.response.data.error;
    } else if (axiosErr.response.data?.detail) {
      apiError.message = axiosErr.response.data.detail;
    }

    throw apiError;
  }
}