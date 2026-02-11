import { ShoppingBag, MapPin, Clock, CreditCard } from "lucide-react";
import { useEffect, useState } from "react";
import type { OrderData } from "./QRCodeDisplay";

interface OrderSummaryProps {
  orderData: OrderData;
}

const OrderSummary = ({ orderData }: OrderSummaryProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 600);
    return () => clearTimeout(timer);
  }, []);

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div
      className={`w-full max-w-sm transition-all duration-500 delay-200 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <div className="flex justify-center mb-4">
        <div className="bg-success/10 text-success px-4 py-1.5 rounded-full text-sm font-medium">
          Order #{orderData.orderId}
        </div>
      </div>

      <div className="bg-card rounded-xl p-4 shadow-card space-y-3">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>{orderData.storeName}</span>
          </div>
          <span className="text-foreground font-medium">
            {orderData.modeOfPurchase}
          </span>
        </div>

        <div className="border-t border-border" />

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <ShoppingBag className="w-4 h-4" />
            <span>
              {orderData.products.length} item
              {orderData.products.length > 1 ? "s" : ""}
            </span>
          </div>
          <div className="pl-6 space-y-1">
            {orderData.products.map((product, index) => (
              <div
                key={index}
                className="flex justify-between text-sm"
              >
                <span className="text-muted-foreground">
                  {product.name} × {product.quantity}
                </span>
                <span className="text-foreground">
                  {formatCurrency(product.price * product.quantity)}
                </span>
              </div>
            ))}
            {orderData.bagIncluded && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Carry Bag</span>
                <span className="text-foreground">Included</span>
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-border" />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Clock className="w-4 h-4" />
            <span>{formatTime(orderData.timestamp)}</span>
          </div>
          <div className="flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-success" />
            <span className="text-lg font-semibold text-foreground">
              {formatCurrency(orderData.totalAmount)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
