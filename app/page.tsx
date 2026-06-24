"use client";

import { useState } from "react";

import Sidebar from "../components/Sidebar";
import TradingChart from "../components/TradingChart";
import Watchlist from "../components/Watchlist";
import AIChat from "../components/AIChat";

export default function Home() {
  const [symbol, setSymbol] =
    useState("OANDA:XAUUSD");

  return (
    <main className="flex h-screen">
      <Sidebar />

      <div className="flex-1 p-4 bg-zinc-800 overflow-auto">
        <TradingChart symbol={symbol} />

        <AIChat currentSymbol={symbol} />
      </div>

      <Watchlist
        onSelect={(symbol) =>
          setSymbol(symbol)
        }
      />
    </main>
  );
}