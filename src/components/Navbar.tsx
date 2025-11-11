import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home, Gamepad2, User, MessageSquare } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-hero rounded-xl flex items-center justify-center font-bold text-primary-foreground shadow-glow">
            PC
          </div>
          <span className="text-2xl font-bold bg-gradient-hero bg-clip-text text-transparent">
            PlayCast
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link to="/feed" className="flex items-center gap-2 text-foreground hover:text-primary transition-smooth">
            <MessageSquare className="w-5 h-5" />
            <span className="font-medium">Feed</span>
          </Link>
          <Link to="/games" className="flex items-center gap-2 text-foreground hover:text-secondary transition-smooth">
            <Gamepad2 className="w-5 h-5" />
            <span className="font-medium">Jeux</span>
          </Link>
          <Link to="/profile" className="flex items-center gap-2 text-foreground hover:text-accent transition-smooth">
            <User className="w-5 h-5" />
            <span className="font-medium">Profil</span>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" asChild className="hidden md:inline-flex">
            <Link to="/auth">Connexion</Link>
          </Button>
          <Button variant="hero" asChild>
            <Link to="/auth">S'inscrire</Link>
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-card">
        <div className="flex items-center justify-around py-3">
          <Link to="/" className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary transition-smooth">
            <Home className="w-6 h-6" />
            <span className="text-xs font-medium">Accueil</span>
          </Link>
          <Link to="/feed" className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary transition-smooth">
            <MessageSquare className="w-6 h-6" />
            <span className="text-xs font-medium">Feed</span>
          </Link>
          <Link to="/games" className="flex flex-col items-center gap-1 text-muted-foreground hover:text-secondary transition-smooth">
            <Gamepad2 className="w-6 h-6" />
            <span className="text-xs font-medium">Jeux</span>
          </Link>
          <Link to="/profile" className="flex flex-col items-center gap-1 text-muted-foreground hover:text-accent transition-smooth">
            <User className="w-6 h-6" />
            <span className="text-xs font-medium">Profil</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
