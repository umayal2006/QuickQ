import { useNavigate } from "react-router-dom";
import { Check, ShoppingBag, Receipt, CreditCard } from "lucide-react";
import { useCart } from "@customer/context/CartContext";
import { Header } from "@customer/components/Header";
import { Button } from "@/components/ui/button";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function Checkout() {
  const navigate = useNavigate();
  const {
    items,
    itemTotal,
    gstAmount,
    handlingFee,
    pickingFee,
    bagCost,
    totalAmount,
    needsBag,
    clearCart,
    selectedStore,
    selectedLocation,
    purchaseMode,
  } = useCart();

  const handlePayNow = async () => {
    try {
      const order = await api.checkout({
        storeName: selectedStore,
        storeLocation: selectedLocation,
        purchaseMode,
        needsBag,
        items: items.map((i) => ({ productId: i.product.id, quantity: i.quantity })),
      });
      clearCart();
      navigate("/customer/payment-success", {
        state: {
          orderData: {
            orderId: order.orderId,
            storeName: order.storeName,
            modeOfPurchase: order.modeOfPurchase,
            products: order.products,
            bagIncluded: order.bagIncluded,
            totalAmount: order.totalAmount,
            paymentStatus: order.paymentStatus,
            timestamp: order.timestamp,
          },
        },
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Payment failed");
    }
  };

  if (items.length === 0) {
    navigate("/customer/cart");
    return null;
  }

  return (
    <div className="min-h-screen bg-background pb-32">
      <Header showBack title="Checkout" />
      
      <div className="max-w-lg mx-auto px-4 pt-4">
        {/* Order Summary */}
        <div className="bg-card rounded-2xl shadow-card mb-4 overflow-hidden animate-fade-in">
          <div className="bg-primary/5 px-4 py-3 border-b border-border">
            <div className="flex items-center gap-2">
              <Receipt className="h-5 w-5 text-primary" />
              <h2 className="font-bold text-foreground">Order Summary</h2>
            </div>
          </div>
          
          <div className="p-4">
            {/* Store Info */}
            <div className="flex items-center gap-3 pb-4 border-b border-border mb-4">
              <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <ShoppingBag className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-foreground">{selectedStore}</p>
                <p className="text-xs text-muted-foreground">
                  {selectedLocation} • {purchaseMode === "in-store" ? "In-Store" : "Take Away"}
                </p>
              </div>
            </div>

            {/* Items List */}
            <div className="space-y-3 mb-4">
              {items.map((item) => (
                <div key={item.product.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{item.product.image}</span>
                    <div>
                      <p className="text-sm font-medium text-foreground">{item.product.name}</p>
                      <p className="text-xs text-muted-foreground">x{item.quantity}</p>
                    </div>
                  </div>
                  <p className="font-medium text-foreground">
                    ₹{item.product.price * item.quantity}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bill Breakdown */}
        <div className="bg-card rounded-2xl shadow-card overflow-hidden animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <div className="bg-primary/5 px-4 py-3 border-b border-border">
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" />
              <h2 className="font-bold text-foreground">Bill Details</h2>
            </div>
          </div>
          
          <div className="p-4 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Item Total</span>
              <span className="text-foreground">₹{itemTotal}</span>
            </div>
            
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">GST (5%)</span>
              <span className="text-foreground">₹{gstAmount}</span>
            </div>
            
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Handling Fee</span>
              <span className="text-foreground">₹{handlingFee}</span>
            </div>
            
            {purchaseMode !== "in-store" && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Platform Fee</span>
                <span className="text-foreground">₹{pickingFee}</span>
              </div>
            )}
            
            {needsBag && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Carry Bag</span>
                <span className="text-foreground">₹{bagCost}</span>
              </div>
            )}
            
            <div className="border-t border-border pt-3 mt-3">
              <div className="flex justify-between">
                <span className="font-bold text-foreground">Total Amount</span>
                <span className="font-bold text-xl text-primary">₹{totalAmount}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Savings Banner */}
        <div className="mt-4 p-3 bg-success/10 rounded-xl flex items-center gap-2 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <div className="h-6 w-6 bg-success rounded-full flex items-center justify-center shrink-0">
            <Check className="h-4 w-4 text-success-foreground" />
          </div>
          <p className="text-sm text-foreground">
            <span className="font-medium">Queue time saved!</span> Skip the line with QuickQ
          </p>
        </div>
      </div>

      {/* Pay Now Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-sticky">
        <div className="max-w-lg mx-auto p-4">
          <Button
            onClick={handlePayNow}
            className="w-full h-14 text-lg font-bold rounded-2xl bg-primary hover:bg-primary/90"
          >
            Pay Now • ₹{totalAmount}
          </Button>
        </div>
      </div>
    </div>
  );
}
