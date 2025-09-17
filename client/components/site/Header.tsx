import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { cn } from "@/lib/utils";
import SearchBar from "./SearchBar";

const NavItem = ({ to, children }: { to: string; children: React.ReactNode }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      cn(
        "px-3 py-2 text-sm font-medium rounded-md transition-colors",
        isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
      )
    }
  >
    {children}
  </NavLink>
);

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:bg-background/80">
      <div className="container flex h-16 items-center gap-4">
        <div className="flex items-center gap-6">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="h-8 w-8 rounded-md bg-brand shadow-sm grid place-items-center text-white font-extrabold">P</div>
            <span className="font-extrabold tracking-tight text-lg">PlayArcade</span>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            <NavItem to="/">Home</NavItem>
            <NavItem to="/games">Games</NavItem>
            <NavItem to="/categories">Categories</NavItem>
          </nav>
        </div>

        <div className="flex-1 hidden md:block">
          <SearchBar onSubmit={(q) => navigate(`/games?q=${encodeURIComponent(q)}`)} />
        </div>

        <button
          className="md:hidden ml-auto inline-flex h-9 w-10 items-center justify-center rounded-md border"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle Menu"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-foreground"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t bg-background">
          <div className="container py-3 space-y-3">
            <SearchBar onSubmit={(q) => { setMobileOpen(false); navigate(`/games?q=${encodeURIComponent(q)}`); }} />
            <div className="flex items-center gap-2">
              <NavItem to="/">Home</NavItem>
              <NavItem to="/games">Games</NavItem>
              <NavItem to="/categories">Categories</NavItem>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
