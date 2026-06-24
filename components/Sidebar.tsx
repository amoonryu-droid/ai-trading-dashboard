import {
  LayoutDashboard,
  Bot,
  Newspaper,
  BookOpen,
  Calendar,
} from "lucide-react";

export default function Sidebar() {
  return (
    <div className="w-64 bg-zinc-900 text-white p-5">
      <h1 className="text-2xl font-bold mb-8">
        AI Trader
      </h1>

      <div className="space-y-5">
        <div className="flex gap-3 items-center">
          <LayoutDashboard size={20} />
          Dashboard
        </div>

        <div className="flex gap-3 items-center">
          <Bot size={20} />
          AI Assistant
        </div>

        <div className="flex gap-3 items-center">
          <Newspaper size={20} />
          News
        </div>

        <div className="flex gap-3 items-center">
          <BookOpen size={20} />
          Journal
        </div>

        <div className="flex gap-3 items-center">
          <Calendar size={20} />
          Calendar
        </div>
      </div>
    </div>
  );
}