interface WatchlistProps {
  onSelect: (symbol: string) => void;
}

export default function Watchlist({
  onSelect,
}: WatchlistProps) {
  const assets = [
    {
      name: "XAUUSD",
      symbol: "OANDA:XAUUSD",
    },
    {
      name: "EURUSD",
      symbol: "OANDA:EURUSD",
    },
    {
      name: "GBPUSD",
      symbol: "OANDA:GBPUSD",
    },
    {
      name: "BTCUSD",
      symbol: "BINANCE:BTCUSDT",
    },
    {
      name: "ETHUSD",
      symbol: "BINANCE:ETHUSDT",
    },
  ];

  return (
    <div className="w-64 bg-zinc-900 text-white p-4">
      <h2 className="font-bold text-xl mb-4">
        Watchlist
      </h2>

      {assets.map((item) => (
        <button
          key={item.symbol}
          onClick={() =>
            onSelect(item.symbol)
          }
          className="w-full text-left border border-zinc-700 rounded p-3 mb-3 hover:bg-zinc-800"
        >
          {item.name}
        </button>
      ))}
    </div>
  );
}