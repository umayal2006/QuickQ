import { useNavigate } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@customer/context/CartContext";
import { Header } from "@customer/components/Header";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { BAG_COST } from "@customer/data/mockData";

export default function Cart() {
  const navigate = useNavigate();
  const {
    items,
    updateQuantity,
    removeItem,
    needsBag,
    setNeedsBag,
    itemTotal,
    totalItems,
  } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header showBack title="Your Cart" />
        <div className="max-w-lg mx-auto px-4 pt-20 text-center">
          <div className="animate-fade-in">
            <div className="h-24 w-24 mx-auto bg-secondary rounded-full flex items-center justify-center mb-6">
              <ShoppingBag className="h-12 w-12 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-6">Add some items to get started</p>
            <Button onClick={() => navigate("/customer/categories")}>
              Browse Products
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-32">
      <Header showBack title="Your Cart" />
      
      <div className="max-w-lg mx-auto px-4 pt-4">
        {/* Cart Items */}
        <div className="space-y-3 mb-6">
          {items.map((item, index) => (
            <div
              key={item.product.id}
              className="bg-card rounded-xl p-4 shadow-card animate-fade-in flex items-center gap-4"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {/* Product Image */}
              <div className="h-16 w-16 bg-secondary rounded-lg flex items-center justify-center text-3xl shrink-0">
                {item.product.image}
              </div>

              {/* Product Info */}
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-foreground truncate">{item.product.name}</h3>
                <p className="text-xs text-muted-foreground">{item.product.size}</p>
                <p className="font-bold text-foreground mt-1">
                  ₹{item.product.price * item.quantity}
                </p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                  className="h-8 w-8 rounded-lg bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors"
                >
                  <Minus className="h-4 w-4 text-foreground" />
                </button>
                <span className="w-8 text-center font-bold text-foreground">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                  className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center hover:bg-primary/90 transition-colors"
                >
                  <Plus className="h-4 w-4 text-primary-foreground" />
                </button>
              </div>

              {/* Delete Button */}
              <button
                onClick={() => removeItem(item.product.id)}
                className="h-8 w-8 rounded-lg flex items-center justify-center text-destructive hover:bg-destructive/10 transition-colors shrink-0"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Bag Option */}
        <div className="bg-card rounded-xl p-4 shadow-card animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-foreground">Do you need a carry bag?</h3>
              <p className="text-sm text-muted-foreground">
                Eco-friendly bag for ₹{BAG_COST}
              </p>
            </div>
            <Switch checked={needsBag} onCheckedChange={setNeedsBag} />
          </div>
        </div>
      </div>

      {/* Bottom Checkout Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-sticky">
        <div className="max-w-lg mx-auto p-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm text-muted-foreground">Subtotal ({totalItems} items)</p>
              <p className="text-xl font-bold text-foreground">₹{itemTotal}</p>
            </div>
            <Button
              onClick={() => navigate("/customer/checkout")}
              className="h-12 px-6 text-base font-semibold rounded-xl"
            >
              Checkout
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
