"use client";

"use client";

import { useState } from "react";

interface AIChatProps {
  currentSymbol: string;
}

export default function AIChat({
  currentSymbol,
}: AIChatProps) {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [marketPrice, setMarketPrice] = useState("");

  async function askGemini() {
    try {
      setLoading(true);

      const symbol = currentSymbol
        .replace("OANDA:", "")
        .replace("BINANCE:", "");

      const marketRes = await fetch(
        `/api/market?symbol=${symbol}`
      );

      const marketData = await marketRes.json();

      setMarketPrice(marketData.price);

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: `
Anda adalah analis trading profesional dengan pengalaman 15 tahun.

Data market realtime:

Pair:
${symbol}

Harga Saat Ini:
${marketData.price}

Permintaan User:
${prompt}

Berikan analisis lengkap:

1. Sentimen Market
2. Trend Saat Ini
3. Support Terdekat
4. Resistance Terdekat
5. Skenario Buy
6. Skenario Sell
7. Stop Loss
8. Risk Reward
9. Kesimpulan

Jawab dalam bahasa Indonesia.

Gunakan format yang rapi dan mudah dibaca.
`,
        }),
      });

      const data = await res.json();

      setResponse(data.response);
    } catch (error) {
      console.error(error);

      setResponse(
        "Gagal mengambil data market atau Gemini tidak merespon."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-zinc-900 rounded-lg p-4 text-white mt-4">
      <h2 className="text-xl font-bold mb-2">
        AI Assistant
      </h2>

      <p className="text-zinc-400">
        Pair Aktif:
        {" "}
        {currentSymbol}
      </p>

      <p className="text-green-400 mb-4">
        Harga Realtime:
        {" "}
        {marketPrice || "-"}
      </p>

      <textarea
        value={prompt}
        onChange={(e) =>
          setPrompt(e.target.value)
        }
        placeholder="Contoh: Analisa market XAUUSD hari ini"
        className="w-full p-3 rounded bg-zinc-800 mb-4"
        rows={4}
      />

      <button
        onClick={askGemini}
        disabled={loading}
        className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {loading
          ? "Menganalisa..."
          : "Analisa"}
      </button>

      <div className="mt-4 p-4 bg-zinc-800 rounded whitespace-pre-wrap">
        {loading
          ? "⏳ Mengambil data market dan menganalisa..."
          : response}
      </div>
    </div>
  );
}