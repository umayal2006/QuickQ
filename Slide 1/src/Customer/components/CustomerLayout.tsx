import { Link, Outlet } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

export function CustomerLayout() {
  return (
    <div className="min-h-screen bg-background">
      <header className="gradient-primary text-primary-foreground py-4 px-6 shadow-lg">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary-foreground/20 rounded-lg">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-xl">QuickQ</h1>
              <p className="text-xs text-primary-foreground/80">Skip the queue, shop smarter</p>
            </div>
          </div>
          <Link
            to="/"
            className="text-sm text-primary-foreground/90 hover:text-primary-foreground transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
