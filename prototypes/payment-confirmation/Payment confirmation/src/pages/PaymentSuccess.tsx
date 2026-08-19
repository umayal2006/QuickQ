import { useNavigate } from "react-router-dom";
import { ArrowRight, Info } from "lucide-react";
import { useEffect, useState } from "react";
import SuccessCheckmark from "@/components/SuccessCheckmark";
import QRCodeDisplay from "@/components/QRCodeDisplay";
import OrderSummary from "@/components/OrderSummary";
import { Button } from "@/components/ui/button";

/**
 * Payment Success Screen for QuickQ
 * 
 * Displayed after successful payment completion.
 * Shows a QR code that store staff scan to verify and pack the order.
 * 
 * QR Data Purpose:
 * - Order verification by packing team
 * - Accurate item matching
 * - Billing error prevention
 * - Faster customer pickup
 */
const PaymentSuccess = () => {
  const navigate = useNavigate();
  const [showContent, setShowContent] = useState(false);

  // Mock order data - in production, this would come from payment context/state
  const mockOrderData = {
    orderId: "QQ2847",
    storeName: "QuickMart Central",
    modeOfPurchase: "Take Away" as const,
    products: [
      { name: "Organic Milk 1L", quantity: 2, price: 85 },
      { name: "Whole Wheat Bread", quantity: 1, price: 45 },
      { name: "Fresh Eggs (12pc)", quantity: 1, price: 120 },
      { name: "Almond Butter", quantity: 1, price: 350 },
    ],
    bagIncluded: true,
    totalAmount: 685,
    paymentStatus: "PAID" as const,
    timestamp: new Date().toISOString(),
  };

  useEffect(() => {
    // Stagger content appearance
    const timer = setTimeout(() => setShowContent(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const handleShopNext = () => {
    // Navigate back to store browsing
    navigate("/");
  };

  return (
    <div className="min-h-screen gradient-subtle flex flex-col">
      {/* Main content area */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        {/* Success Header */}
        <div
          className={`text-center mb-6 transition-all duration-500 ${
            showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <SuccessCheckmark />
          
          <h1 className="text-2xl font-bold text-foreground mt-6 mb-2">
            Order Confirmed
          </h1>
          <p className="text-muted-foreground">
            Your payment was successful
          </p>
        </div>

        {/* QR Code - Central Focus */}
        <QRCodeDisplay orderData={mockOrderData} />

        {/* Order Summary */}
        <div className="mt-6 w-full flex justify-center">
          <OrderSummary orderData={mockOrderData} />
        </div>
      </main>

      {/* Bottom Action Area - Fixed */}
      <div className="sticky bottom-0 left-0 right-0 bg-background/80 backdrop-blur-lg border-t border-border px-4 py-4 pb-safe">
        <div className="max-w-sm mx-auto space-y-3">
          {/* Primary CTA */}
          <Button
            variant="success"
            size="xl"
            className="w-full"
            onClick={handleShopNext}
          >
            Shop Next
            <ArrowRight className="w-5 h-5 ml-1" />
          </Button>

          {/* Helper text */}
          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <Info className="w-3.5 h-3.5" />
            <span>Keep this screen ready until your order is packed</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
