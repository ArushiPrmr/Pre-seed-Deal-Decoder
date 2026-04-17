import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const message = await client.messages.create({
      model: "claude-opus-4-5",
      max_tokens: 4096,
      messages: [
        {
          role: "user",
          content: `You are an expert startup attorney and VC analyst. Analyze this pre-seed deal and return ONLY a valid JSON object with no markdown, no backticks, no extra text whatsoever.

Deal details: ${JSON.stringify(body)}

Return exactly this JSON structure:
{
  "deal_score": {
    "score": "founder_favorable" or "fair" or "investor_favorable" or "seek_advice",
    "score_rationale": "2 sentence explanation of the score",
    "bottom_line": "One punchy sentence bottom line"
  },
  "deal_summary": {
    "one_line": "One line summary of the deal",
    "instrument_explained": "Plain English explanation of the instrument",
    "effective_ownership_sold": "e.g. ~6.25% at conversion"
  },
  "red_flags": ["red flag 1", "red flag 2"],
  "benchmark": {
    "valuation_cap_verdict": "below_market" or "at_market" or "above_market" or "not_applicable",
    "valuation_cap_context": "Explanation of valuation cap vs market",
    "discount_rate_verdict": "below_market" or "at_market" or "above_market" or "not_applicable",
    "discount_rate_context": "Explanation of discount rate vs market",
    "raise_size_verdict": "below_market" or "at_market" or "above_market" or "not_applicable",
    "raise_size_context": "Explanation of raise size vs market",
    "raise_size_verdict": "at_market"
  },
  "dilution_model": {
    "estimated_series_a_dilution": "e.g. ~6.25%",
    "dilution_explanation": "Plain English explanation of dilution",
    "cumulative_dilution_warning": "none" or "warning message if concerning"
  },
  "term_analysis": [
    {
      "term": "Term name",
      "verdict": "founder_favorable" or "fair" or "investor_favorable" or "red_flag" or "not_applicable",
      "plain_english": "What this term means",
      "assessment": "Whether this is good or bad for founder"
    }
  ],
  "negotiation_levers": [
    {
      "lever": "Term to negotiate",
      "priority": "high" or "medium" or "low",
      "what_to_ask_for": "Specific ask",
      "why_it_matters": "Why this matters",
      "how_to_frame_it": "How to phrase the ask"
    }
  ],
  "disclaimer": "This analysis is for informational purposes only and does not constitute legal or financial advice."
}`,
        },
      ],
    });

    const text =
      message.content[0].type === "text" ? message.content[0].text : "";
    const analysis = JSON.parse(text);
    return NextResponse.json(analysis);
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Analysis failed", details: String(error) },
      { status: 500 }
    );
  }
}
