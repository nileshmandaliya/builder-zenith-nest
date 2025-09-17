import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t bg-white/60 dark:bg-background/80">
      <div className="container py-10 grid gap-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-md bg-brand shadow-sm grid place-items-center text-white font-extrabold">P</div>
            <span className="font-extrabold tracking-tight text-lg">PlayArcade</span>
          </div>
          <p className="text-sm text-muted-foreground mt-3 max-w-xs">Play free online games right in your browser. Zero installs. Instant fun.</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold mb-3">Explore</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/games" className="hover:text-foreground">All Games</Link></li>
            <li><Link to="/categories" className="hover:text-foreground">Categories</Link></li>
            <li><a href="#popular" className="hover:text-foreground">Popular</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold mb-3">Categories</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#action" className="hover:text-foreground">Action</a></li>
            <li><a href="#puzzle" className="hover:text-foreground">Puzzle</a></li>
            <li><a href="#racing" className="hover:text-foreground">Racing</a></li>
            <li><a href="#multiplayer" className="hover:text-foreground">Multiplayer</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold mb-3">About</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#privacy" className="hover:text-foreground">Privacy</a></li>
            <li><a href="#terms" className="hover:text-foreground">Terms</a></li>
            <li><a href="#contact" className="hover:text-foreground">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t py-6 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} PlayArcade. All rights reserved.</div>
    </footer>
  );
}
