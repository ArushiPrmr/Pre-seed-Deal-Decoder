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
      max_tokens: 2048,
      messages: [
        {
          role: "user",
          content: `You are an expert startup attorney and VC analyst. Analyze this pre-seed deal and return ONLY a valid JSON object with no markdown, no backticks, no extra text.

Deal details: ${JSON.stringify(body)}

Return exactly this JSON structure:
{
  "overall_rating": "Fair" or "Founder-Friendly" or "Investor-Friendly",
  "summary": "2-3 sentence plain English summary",
  "key_terms": [{"term": "name", "value": "value", "explanation": "plain English explanation"}],
  "red_flags": ["list of concerns"],
  "positives": ["list of good things"],
  "negotiation_tips": ["specific things to push back on"]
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
