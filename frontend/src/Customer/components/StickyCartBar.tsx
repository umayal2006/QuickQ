import { ShoppingCart, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@customer/context/CartContext";
import { Button } from "@/components/ui/button";

export function StickyCartBar() {
  const { totalItems, itemTotal } = useCart();
  const navigate = useNavigate();

  if (totalItems === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 animate-slide-up">
      <div className="mx-auto max-w-lg px-4 pb-4">
        <Button
          onClick={() => navigate("/customer/cart")}
          className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground shadow-sticky rounded-2xl flex items-center justify-between px-5"
        >
          <div className="flex items-center gap-3">
            <div className="relative">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {totalItems}
              </span>
            </div>
            <span className="font-medium">
              {totalItems} {totalItems === 1 ? "item" : "items"} in cart
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold">₹{itemTotal}</span>
            <ChevronRight className="h-5 w-5" />
          </div>
        </Button>
      </div>
    </div>
  );
}
