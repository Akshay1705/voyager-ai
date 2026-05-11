import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Extracts the day number and content from an itinerary string like "Day 1: ..." */
export function parseDay(raw: string): { dayLabel: string; content: string } {
  const match = raw.match(/^(Day\s*\d+)\s*[:\-–]?\s*/i);
  if (match) {
    return {
      dayLabel: match[1],
      content: raw.slice(match[0].length).trim(),
    };
  }
  return { dayLabel: "Day", content: raw.trim() };
}
