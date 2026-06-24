"use client";

import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");

  async function askGemini() {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt,
      }),
    });

    const data = await res.json();
    setResponse(data.response || data.error);
  }

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-5">
        AI Trading Dashboard
      </h1>

      <textarea
        className="border p-2 w-full"
        rows={5}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Tanyakan sesuatu..."
      />

      <button
        onClick={askGemini}
        className="bg-black text-white px-4 py-2 mt-4 rounded"
      >
        Kirim
      </button>

      <div className="mt-6 border p-4 rounded">
        {response}
      </div>
    </main>
  );
}