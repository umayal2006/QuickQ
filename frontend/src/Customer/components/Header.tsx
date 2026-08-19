import { ArrowLeft, Store, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@customer/context/CartContext";

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  showStoreInfo?: boolean;
}

export function Header({ title, showBack = false, showStoreInfo = false }: HeaderProps) {
  const navigate = useNavigate();
  const { selectedStore, selectedLocation, purchaseMode } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-lg mx-auto px-4 h-14 flex items-center gap-3">
        {showBack && (
          <button
            onClick={() => navigate(-1)}
            className="h-9 w-9 rounded-full bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 text-foreground" />
          </button>
        )}
        
        {showStoreInfo && selectedStore ? (
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <Store className="h-4 w-4 text-primary shrink-0" />
              <span className="font-semibold text-foreground truncate">{selectedStore}</span>
              {purchaseMode && (
                <span className="shrink-0 text-xs font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                  {purchaseMode === "in-store" ? "In-Store" : "Take Away"}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="h-3 w-3" />
              <span className="truncate">{selectedLocation}</span>
            </div>
          </div>
        ) : title ? (
          <h1 className="font-bold text-lg text-foreground">{title}</h1>
        ) : null}
      </div>
    </header>
  );
}
