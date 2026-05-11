import { NextRequest, NextResponse } from "next/server";

const DJANGO_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    console.log("[API Route] Forwarding to Django:", body);

    const djangoRes = await fetch(
      `${DJANGO_BASE_URL}/api/generate-itinerary/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(body),
        // 90 second timeout — Gemini can be slow
        signal: AbortSignal.timeout(90_000),
      }
    );

    const responseText = await djangoRes.text();
    console.log("[API Route] Django status:", djangoRes.status);
    console.log("[API Route] Django response:", responseText);

    // If Django returned an error, forward it clearly
    if (!djangoRes.ok) {
      return NextResponse.json(
        {
          error: `Django returned ${djangoRes.status}`,
          detail: responseText,
        },
        { status: djangoRes.status }
      );
    }

    // Parse and return the successful response
    const data = JSON.parse(responseText);
    return NextResponse.json(data);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[API Route] Error:", message);

    // Django is not reachable
    if (message.includes("fetch failed") || message.includes("ECONNREFUSED")) {
      return NextResponse.json(
        {
          error:
            "Cannot connect to Django backend. Make sure it is running on http://127.0.0.1:8000",
        },
        { status: 503 }
      );
    }

    return NextResponse.json({ error: message }, { status: 500 });
  }
}