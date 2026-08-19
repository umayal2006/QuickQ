import { QRCodeSVG } from "qrcode.react";
import { useEffect, useState } from "react";

interface OrderData {
  orderId: string;
  storeName: string;
  modeOfPurchase: "In-store" | "Take Away";
  products: Array<{ name: string; quantity: number; price: number }>;
  bagIncluded: boolean;
  totalAmount: number;
  paymentStatus: "PAID";
  timestamp: string;
}

interface QRCodeDisplayProps {
  orderData: OrderData;
}

/**
 * QR Code component for order verification
 * Generates a scannable QR containing order details
 * Used by store staff to verify and pack orders accurately
 */
const QRCodeDisplay = ({ orderData }: QRCodeDisplayProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Delay for entrance animation after success checkmark
    const timer = setTimeout(() => setIsVisible(true), 400);
    return () => clearTimeout(timer);
  }, []);

  // Convert order data to JSON string for QR code
  const qrValue = JSON.stringify({
    id: orderData.orderId,
    store: orderData.storeName,
    mode: orderData.modeOfPurchase,
    items: orderData.products.map((p) => ({
      n: p.name,
      q: p.quantity,
      p: p.price,
    })),
    bag: orderData.bagIncluded,
    total: orderData.totalAmount,
    status: orderData.paymentStatus,
    ts: orderData.timestamp,
  });

  return (
    <div
      className={`transition-all duration-700 delay-100 ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-4 scale-95"
      }`}
    >
      {/* QR Container with elevated card styling */}
      <div className="bg-card rounded-2xl p-6 shadow-elevated">
        {/* QR Code wrapper with pure white background for maximum contrast */}
        <div className="bg-qr-background rounded-xl p-4 flex items-center justify-center">
          <QRCodeSVG
            value={qrValue}
            size={200}
            level="H" // High error correction for retail scanning
            includeMargin={false}
            bgColor="hsl(0, 0%, 100%)"
            fgColor="hsl(160, 10%, 10%)"
          />
        </div>

        {/* QR Label */}
        <p className="text-center text-sm text-muted-foreground mt-4 leading-relaxed">
          Show this QR at the packing counter
          <br />
          for order verification
        </p>
      </div>
    </div>
  );
};

export default QRCodeDisplay;
