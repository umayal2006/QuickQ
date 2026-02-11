import * as React from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isHome ? "bg-transparent" : "bg-card/80 backdrop-blur-lg border-b border-border"
    )}>
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link 
            to="/" 
            className={cn(
              "text-2xl font-bold transition-colors",
              isHome ? "text-primary-foreground" : "text-primary"
            )}
          >
            QuickQ
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-4">
            <Button 
              variant={isHome ? "hero-outline" : "outline"}
              size="default"
              asChild
            >
              <Link to="/login">Login</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={cn(
              "md:hidden p-2 rounded-lg transition-colors",
              isHome ? "text-primary-foreground hover:bg-white/10" : "text-foreground hover:bg-accent"
            )}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-card border-b border-border p-4 animate-slide-up">
            <Button variant="outline" className="w-full" asChild>
              <Link to="/login" onClick={() => setIsMenuOpen(false)}>Login</Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};
