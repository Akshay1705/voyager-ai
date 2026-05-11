import { useState, useCallback } from "react";
import { generateItinerary } from "@/services/itinerary";
import type {
  FormState,
  ItineraryResponse,
  ApiError,
} from "@/types";

interface UseItineraryReturn {
  itinerary: ItineraryResponse | null;
  isLoading: boolean;
  error: string | null;
  generate: (form: FormState) => Promise<void>;
  reset: () => void;
}

export function useItinerary(): UseItineraryReturn {
  const [itinerary, setItinerary] = useState<ItineraryResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = useCallback(async (form: FormState) => {
    if (!form.interests) return;

    setIsLoading(true);
    setError(null);
    setItinerary(null);

    try {
      const result = await generateItinerary({
        destination: form.destination,
        days: form.days,
        budget: form.budget,
        interests: form.interests,
      });
      setItinerary(result);
    } catch (err) {
      const apiErr = err as ApiError;
      setError(apiErr.message ?? "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setItinerary(null);
    setError(null);
  }, []);

  return { itinerary, isLoading, error, generate, reset };
}
