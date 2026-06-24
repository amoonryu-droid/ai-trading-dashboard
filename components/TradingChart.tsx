"use client";

import { useEffect } from "react";

interface TradingChartProps {
  symbol: string;
}

export default function TradingChart({
  symbol,
}: TradingChartProps) {
  useEffect(() => {
    const container =
      document.getElementById("tv_chart");

    if (!container) return;

    container.innerHTML = "";

    const script =
      document.createElement("script");

    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";

    script.async = true;

    script.innerHTML = JSON.stringify({
      autosize: true,
      symbol,
      interval: "15",
      timezone: "Asia/Jakarta",
      theme: "dark",
      style: "1",
      allow_symbol_change: true,
    });

    container.appendChild(script);
  }, [symbol]);

  return (
    <div
      id="tv_chart"
      className="h-[600px] w-full"
    />
  );
}