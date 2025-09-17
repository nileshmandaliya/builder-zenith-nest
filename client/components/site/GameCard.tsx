import { Link } from "react-router-dom";

export type Game = {
  id: string;
  title: string;
  image: string;
  tags?: string[];
};

export default function GameCard({ game }: { game: Game }) {
  return (
    <Link to={`/games?id=${encodeURIComponent(game.id)}`} className="group block">
      <div className="relative overflow-hidden rounded-xl border bg-white shadow-sm">
        <img
          src={game.image}
          alt={game.title}
          className="h-40 w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="absolute inset-x-0 bottom-0 p-3 text-white">
          <div className="line-clamp-1 font-semibold drop-shadow">{game.title}</div>
          {game.tags && (
            <div className="mt-1 flex flex-wrap gap-1">
              {game.tags.slice(0, 2).map((t) => (
                <span key={t} className="text-[10px] rounded px-1.5 py-0.5 bg-black/40 backdrop-blur">
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white shadow-lg">Play</span>
        </div>
      </div>
    </Link>
  );
}
