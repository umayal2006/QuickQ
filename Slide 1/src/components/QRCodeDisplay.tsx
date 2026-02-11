import { QRCodeSVG } from "qrcode.react";
import { useEffect, useState } from "react";

export interface OrderData {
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

const QRCodeDisplay = ({ orderData }: QRCodeDisplayProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 400);
    return () => clearTimeout(timer);
  }, []);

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
      <div className="bg-card rounded-2xl p-6 shadow-elevated">
        <div className="bg-white rounded-xl p-4 flex items-center justify-center">
          <QRCodeSVG
            value={qrValue}
            size={200}
            level="H"
            includeMargin={false}
            bgColor="hsl(0, 0%, 100%)"
            fgColor="hsl(160, 10%, 10%)"
          />
        </div>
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
