import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../lib/api";
import { socket } from "../lib/socket";
import type { Order, OrderStatus as Status } from "../lib/types";

const STEPS: Status[] = ["NEW", "ACCEPTED", "PREPARING", "READY", "COMPLETED"];
const STEP_LABEL: Record<Status, string> = {
  NEW: "Order Placed",
  ACCEPTED: "Accepted",
  PREPARING: "Preparing",
  READY: "Ready for Pickup",
  COMPLETED: "Collected",
  CANCELLED: "Cancelled",
};

export default function OrderStatus() {
  const { orderId } = useParams();
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!orderId) return;
    api.get(`/orders/${orderId}`).then((res) => setOrder(res.data));

    const onUpdate = (updated: Order) => {
      if (updated.orderId === orderId) setOrder(updated);
    };
    socket.on("order:updated", onUpdate);
    return () => {
      socket.off("order:updated", onUpdate);
    };
  }, [orderId]);

  if (!order) {
    return <div className="min-h-screen flex items-center justify-center text-slate-500">Loading order...</div>;
  }

  const currentIndex = STEPS.indexOf(order.status);

  return (
    <div className="min-h-screen bg-slate-50 flex justify-center px-4 py-10">
      <div className="bg-white rounded-xl shadow-md w-full max-w-md p-6">
        <h1 className="text-lg font-bold text-indigo-700 mb-1">Order {order.orderId}</h1>
        <p className="text-sm text-slate-500 mb-6">
          {order.isValidated ? "Collected & validated ✅" : "Show this screen at the counter to collect."}
        </p>

        <div className="space-y-4">
          {STEPS.map((step, i) => (
            <div key={step} className="flex items-center gap-3">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  i <= currentIndex ? "bg-indigo-600 text-white" : "bg-slate-200 text-slate-500"
                }`}
              >
                {i + 1}
              </div>
              <span className={i <= currentIndex ? "text-slate-800 font-medium" : "text-slate-400"}>
                {STEP_LABEL[step]}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t text-sm text-slate-600 flex justify-between">
          <span>Total</span>
          <span className="font-semibold">₹{order.totalAmount}</span>
        </div>
      </div>
    </div>
  );
}
