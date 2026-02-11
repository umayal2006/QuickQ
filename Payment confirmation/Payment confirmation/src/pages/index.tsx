import { useNavigate } from "react-router-dom";
import { ShoppingCart, CreditCard, Smartphone, Banknote, Loader2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

type PaymentMethod = "upi" | "card" | "cash";

/**
 * QuickQ Landing/Store Page
 * Simplified demo page to simulate the checkout flow
 */
const Index = () => {
  const navigate = useNavigate();
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>("upi");
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePaymentComplete = () => {
    // For UPI and Card, show redirecting state
    if (selectedMethod === "upi" || selectedMethod === "card") {
      setIsProcessing(true);
      // Simulate payment gateway redirect and processing
      setTimeout(() => {
        navigate("/payment-success");
      }, 2000);
    } else {
      // Cash payment goes directly to confirmation
      navigate("/payment-success");
    }
  };

  const paymentMethods = [
    { id: "upi" as PaymentMethod, label: "UPI", icon: Smartphone },
    { id: "card" as PaymentMethod, label: "Card", icon: CreditCard },
    { id: "cash" as PaymentMethod, label: "Cash", icon: Banknote },
  ];

  return (
    <div className="min-h-screen gradient-subtle flex flex-col">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-4">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">QuickQ</h1>
            <p className="text-xs text-muted-foreground">Fast • Simple • Smart</p>
          </div>
          <div className="relative">
            <ShoppingCart className="w-6 h-6 text-foreground" />
            <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium">
              4
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <div className="max-w-sm w-full space-y-6">
          {/* Demo Card */}
          <div className="bg-card rounded-2xl p-6 shadow-elevated text-center relative overflow-hidden">
            {/* Processing Overlay */}
            {isProcessing && (
              <div className="absolute inset-0 bg-card/95 backdrop-blur-sm flex flex-col items-center justify-center z-10 animate-fade-in">
                <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
                <p className="text-foreground font-medium">Redirecting to payment...</p>
                <p className="text-sm text-muted-foreground mt-1">Please wait</p>
              </div>
            )}

            <div className="w-16 h-16 gradient-success rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="w-8 h-8 text-primary-foreground" />
            </div>
            
            <h2 className="text-lg font-semibold text-foreground mb-2">
              Ready to Checkout
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Select payment method and complete your order
            </p>

            {/* Order Preview */}
            <div className="bg-secondary rounded-xl p-4 mb-6 text-left">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Organic Milk 1L × 2</span>
                  <span className="text-foreground">₹170</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Whole Wheat Bread</span>
                  <span className="text-foreground">₹45</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Fresh Eggs (12pc)</span>
                  <span className="text-foreground">₹120</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Almond Butter</span>
                  <span className="text-foreground">₹350</span>
                </div>
                <div className="border-t border-border pt-2 mt-2">
                  <div className="flex justify-between font-semibold">
                    <span className="text-foreground">Total</span>
                    <span className="text-foreground">₹685</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                const isSelected = selectedMethod === method.id;
                return (
                  <button
                    key={method.id}
                    onClick={() => setSelectedMethod(method.id)}
                    disabled={isProcessing}
                    className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none ${
                      isSelected
                        ? "bg-success-light border-success text-success-dark"
                        : "bg-secondary border-transparent text-muted-foreground hover:border-border"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-xs font-medium">{method.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Pay Button */}
            <Button
              variant="success"
              size="xl"
              className="w-full"
              onClick={handlePaymentComplete}
              disabled={isProcessing}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : (
                `Pay ₹685 via ${selectedMethod.toUpperCase()}`
              )}
            </Button>
          </div>

          {/* Info Text */}
          <p className="text-xs text-center text-muted-foreground">
            {selectedMethod === "cash" 
              ? "Cash payment — Pay at counter and receive your QR confirmation"
              : "You'll be redirected to complete the payment securely"
            }
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border px-4 py-3">
        <p className="text-xs text-center text-muted-foreground">
          QuickQ — Queue-free retail checkout
        </p>
      </footer>
    </div>
  );
};

export default Index;
