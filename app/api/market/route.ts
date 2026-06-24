import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const symbol =
    searchParams.get("symbol") || "XAU/USD";

  const apiKey =
    process.env.TWELVEDATA_API_KEY;

  const url =
    `https://api.twelvedata.com/price?symbol=${symbol}&apikey=${apiKey}`;

  const res = await fetch(url);

  const data = await res.json();

  return NextResponse.json(data);
}