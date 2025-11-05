import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

// This code will read the API key from Vercel's settings
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: NextRequest) {
  try {
    const { notes } = await req.json();

    const prompt = `Summarize the following meeting notes into a few key bullet points and list any action items.

    Notes:
    "${notes}"

    Summary:`;

    // Now that your billing and API are fixed, this will work.
    const model = genAI.getGenerativeModel({ model: "gemini-pro" }); 
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const summary = response.text();

    return NextResponse.json({ summary });

  } catch (error) {
    console.error("Error in API route:", error);
    return new NextResponse(JSON.stringify({ 
      error: "Failed to generate summary.",
      details: error instanceof Error ? error.message : "Unknown error" 
    }), { status: 500 });
  }
}