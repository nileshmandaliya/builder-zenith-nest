import { useMemo, useState } from "react";
import Layout from "@/components/site/Layout";
import CategoryPills from "@/components/site/CategoryPills";
import GameCard, { Game } from "@/components/site/GameCard";
import SearchBar from "@/components/site/SearchBar";

const ALL_GAMES: Game[] = [
  { id: "subway-surfers", title: "Subway Surfers: City Rush", image: "https://images.unsplash.com/photo-1606117331085-5760e3b58520?q=80&w=1200&auto=format&fit=crop", tags: ["Runner", "Arcade"] },
  { id: "merge-kingdom", title: "Merge Kingdoms", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop", tags: ["Strategy", "Puzzle"] },
  { id: "drift-max", title: "Drift Max Racing", image: "https://images.unsplash.com/photo-1493238792000-8113da705763?q=80&w=1200&auto=format&fit=crop", tags: ["Racing"] },
  { id: "word-quest", title: "Word Quest", image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop", tags: ["Puzzle"] },
  { id: "space-blaster", title: "Space Blaster", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop", tags: ["Shooting", "Arcade"] },
  { id: "stickman-brawl", title: "Stickman Brawl", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop", tags: ["Action"] },
  { id: "mini-golf-3d", title: "Mini Golf 3D", image: "https://images.unsplash.com/photo-1518600506278-4e8ef466b810?q=80&w=1200&auto=format&fit=crop", tags: ["Sports"] },
  { id: "battle-royale", title: "Cartoon Battle Royale", image: "https://images.unsplash.com/photo-1550745168-9b06a4af1f36?q=80&w=1200&auto=format&fit=crop", tags: ["Multiplayer", "Action"] },
  { id: "city-builder", title: "City Builder", image: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?q=80&w=1200&auto=format&fit=crop", tags: ["Strategy"] },
  { id: "cook-dash", title: "Cook Dash", image: "https://images.unsplash.com/photo-1495546968767-f0573cca821e?q=80&w=1200&auto=format&fit=crop", tags: ["Arcade"] },
  { id: "parkour-pro", title: "Parkour Pro", image: "https://images.unsplash.com/photo-1546443046-ed1ce6ffd1d1?q=80&w=1200&auto=format&fit=crop", tags: ["Runner", "Action"] },
  { id: "islands-mp", title: "Islands Multiplayer", image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?q=80&w=1200&auto=format&fit=crop", tags: ["Multiplayer", "Adventure"] },
];

export default function Index() {
  const [active, setActive] = useState("Popular");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const bySearch = q
      ? ALL_GAMES.filter((g) => g.title.toLowerCase().includes(q.toLowerCase()))
      : ALL_GAMES;
    if (active === "Popular" || active === "New") return bySearch;
    return bySearch.filter((g) => g.tags?.some((t) => t.toLowerCase() === active.toLowerCase()));
  }, [active, q]);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative border-b bg-gradient-to-br from-brand/10 via-white to-white">
        <div className="container py-10 md:py-14">
          <div className="grid gap-8 md:grid-cols-[1fr,420px]">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight max-w-2xl">Play free online games instantly</h1>
              <p className="mt-3 text-muted-foreground max-w-xl">No downloads. No sign-ups. Pick a game and start playing now, right in your browser.</p>
              <div className="mt-6 max-w-xl">
                <SearchBar onSubmit={setQ} />
                <div className="mt-2 text-xs text-muted-foreground">
                  Trending: <button className="underline underline-offset-4" onClick={() => setQ("racing")}>racing</button>, <button className="underline underline-offset-4" onClick={() => setQ("puzzle")}>puzzle</button>, <button className="underline underline-offset-4" onClick={() => setQ("multiplayer")}>multiplayer</button>
                </div>
              </div>
            </div>
            <div className="relative hidden md:block">
              <div className="absolute -inset-6 rounded-3xl bg-gradient-to-tr from-brand/20 to-brand/0 blur-2xl" />
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border shadow-lg">
                <img src="https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1600&auto=format&fit=crop" alt="Featured games" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>

          <div className="mt-8">
            <CategoryPills active={active} onSelect={setActive} />
          </div>
        </div>
      </section>

      {/* Grids */}
      <section id="popular" className="container py-10 md:py-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-xl font-bold">{active === "Popular" ? "Trending Now" : active}</h2>
          <a href="/games" className="text-sm text-primary hover:underline">See all</a>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filtered.map((g) => (
            <GameCard key={g.id} game={g} />
          ))}
        </div>
      </section>

      <section className="container py-10 md:py-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-xl font-bold">Top Picks For You</h2>
          <a href="/games" className="text-sm text-primary hover:underline">See all</a>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {ALL_GAMES.slice(0, 10).map((g) => (
            <GameCard key={g.id} game={g} />
          ))}
        </div>
      </section>
    </Layout>
  );
}
