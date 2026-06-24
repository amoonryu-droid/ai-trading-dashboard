import { NextResponse } from "next/server";
import { model } from "../../../lib/gemini";
export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    const result = await model.generateContent(prompt);
    const response = result.response.text();

    return NextResponse.json({
      response,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json({
      error: String(error),
    });
  }
}