import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Store, ShoppingBag, ChevronRight } from "lucide-react";
import { useCart } from "@customer/context/CartContext";
import { Button } from "@/components/ui/button";
import { Header } from "@customer/components/Header";

type PurchaseMode = "in-store" | "take-away";

export default function ModeSelection() {
  const navigate = useNavigate();
  const { setPurchaseMode } = useCart();
  const [selectedMode, setSelectedMode] = useState<PurchaseMode | null>(null);

  const handleProceed = () => {
    if (selectedMode) {
      setPurchaseMode(selectedMode);
      navigate("/customer/categories");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header showBack title="QuickQ" />
      
      <div className="max-w-lg mx-auto px-4 pt-8">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Choose Mode of Purchasing
          </h1>
          <p className="text-muted-foreground">
            How would you like to shop today?
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 mb-8">
          {/* In-Store Option */}
          <button
            onClick={() => setSelectedMode("in-store")}
            className={`
              p-6 rounded-2xl border-2 transition-all duration-200 animate-slide-up
              flex items-center gap-5
              ${selectedMode === "in-store"
                ? "border-primary bg-primary/5 shadow-card-hover"
                : "border-border bg-card hover:border-primary/50 shadow-card"
              }
            `}
            style={{ animationDelay: "0.1s" }}
          >
            <div className={`
              h-16 w-16 rounded-2xl flex items-center justify-center shrink-0
              ${selectedMode === "in-store" ? "bg-primary" : "bg-secondary"}
            `}>
              <Store className={`h-8 w-8 ${selectedMode === "in-store" ? "text-primary-foreground" : "text-foreground"}`} />
            </div>
            <div className="text-left">
              <h3 className="font-bold text-lg text-foreground">In-Store Purchasing</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Shop and collect your items at the store
              </p>
            </div>
            {selectedMode === "in-store" && (
              <div className="ml-auto shrink-0">
                <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center">
                  <svg className="h-4 w-4 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            )}
          </button>

          {/* Take Away Option */}
          <button
            onClick={() => setSelectedMode("take-away")}
            className={`
              p-6 rounded-2xl border-2 transition-all duration-200 animate-slide-up
              flex items-center gap-5
              ${selectedMode === "take-away"
                ? "border-primary bg-primary/5 shadow-card-hover"
                : "border-border bg-card hover:border-primary/50 shadow-card"
              }
            `}
            style={{ animationDelay: "0.2s" }}
          >
            <div className={`
              h-16 w-16 rounded-2xl flex items-center justify-center shrink-0
              ${selectedMode === "take-away" ? "bg-primary" : "bg-secondary"}
            `}>
              <ShoppingBag className={`h-8 w-8 ${selectedMode === "take-away" ? "text-primary-foreground" : "text-foreground"}`} />
            </div>
            <div className="text-left">
              <h3 className="font-bold text-lg text-foreground">Take Away</h3>
              <p className="text-sm text-muted-foreground mt-1">
                We'll pack your order for quick pickup
              </p>
            </div>
            {selectedMode === "take-away" && (
              <div className="ml-auto shrink-0">
                <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center">
                  <svg className="h-4 w-4 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            )}
          </button>
        </div>

        {/* Proceed Button */}
        <Button
          onClick={handleProceed}
          disabled={!selectedMode}
          className="w-full h-14 text-lg font-semibold rounded-2xl"
        >
          Proceed
          <ChevronRight className="h-5 w-5 ml-2" />
        </Button>
      </div>
    </div>
  );
}
