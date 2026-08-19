import { Plus, Minus } from "lucide-react";
import { Product } from "@customer/data/mockData";
import { useCart } from "@customer/context/CartContext";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem, updateQuantity, getItemQuantity } = useCart();
  const quantity = getItemQuantity(product.id);

  return (
    <div className="bg-card rounded-xl p-3 shadow-card hover:shadow-card-hover transition-all duration-200 animate-fade-in flex flex-col">
      {/* Product Image */}
      <div className="aspect-square bg-secondary/50 rounded-lg flex items-center justify-center text-4xl mb-3">
        {product.image}
      </div>

      {/* Product Info */}
      <div className="flex-1 flex flex-col">
        <h3 className="font-medium text-sm text-foreground line-clamp-2 mb-1">
          {product.name}
        </h3>
        <p className="text-xs text-muted-foreground mb-2">{product.size}</p>
        
        <div className="mt-auto flex items-center justify-between">
          <span className="font-bold text-foreground">₹{product.price}</span>
          
          {quantity === 0 ? (
            <Button
              size="sm"
              onClick={() => addItem(product)}
              className="h-8 px-4 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground font-semibold text-sm rounded-lg transition-colors"
            >
              ADD
            </Button>
          ) : (
            <div className="flex items-center gap-1 bg-primary rounded-lg overflow-hidden">
              <button
                onClick={() => updateQuantity(product.id, quantity - 1)}
                className="h-8 w-8 flex items-center justify-center text-primary-foreground hover:bg-primary/80 transition-colors"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-6 text-center font-bold text-primary-foreground text-sm">
                {quantity}
              </span>
              <button
                onClick={() => updateQuantity(product.id, quantity + 1)}
                className="h-8 w-8 flex items-center justify-center text-primary-foreground hover:bg-primary/80 transition-colors"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
