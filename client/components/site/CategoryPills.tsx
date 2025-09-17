import { useRef } from "react";

const CATS = [
  "Popular",
  "New",
  "Action",
  "Adventure",
  "Puzzle",
  "Racing",
  "Sports",
  "Shooting",
  "Multiplayer",
  "Runner",
  "Arcade",
  "Strategy",
];

export default function CategoryPills({ active = "Popular", onSelect }: { active?: string; onSelect?: (v: string) => void }) {
  const scroller = useRef<HTMLDivElement>(null);
  return (
    <div className="relative">
      <div ref={scroller} className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {CATS.map((c) => (
          <button
            key={c}
            onClick={() => onSelect?.(c)}
            className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-colors ${
              c === active ? "bg-primary text-primary-foreground border-transparent" : "bg-white hover:bg-secondary text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
