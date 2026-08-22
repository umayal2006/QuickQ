import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../lib/api";
import type { Counter, MenuItem, Order } from "../lib/types";

export default function CustomerOrder() {
  const { counterCode } = useParams();
  const navigate = useNavigate();
  const [counter, setCounter] = useState<Counter | null>(null);
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [customerName, setCustomerName] = useState("");
  const [error, setError] = useState("");
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!counterCode) return;
    api
      .get(`/counters/resolve/${counterCode}`)
      .then((res) => setCounter(res.data))
      .catch(() => setError("This QR code is invalid or no longer active."));
    api.get("/menu").then((res) => setMenu(res.data.filter((m: MenuItem) => m.isAvailable)));
  }, [counterCode]);

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const next = { ...prev, [id]: Math.max(0, (prev[id] || 0) + delta) };
      if (next[id] === 0) delete next[id];
      return next;
    });
  };

  const cartItems = Object.entries(cart).map(([id, qty]) => {
    const item = menu.find((m) => m._id === id)!;
    return { item, qty };
  });
  const total = cartItems.reduce((sum, ci) => sum + ci.item.price * ci.qty, 0);

  const placeOrder = async () => {
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/orders", {
        counterCode,
        customerName: customerName || "Guest",
        items: cartItems.map((ci) => ({ menuItemId: ci.item._id, quantity: ci.qty })),
      });
      setPlacedOrder(data);
    } catch (err: any) {
      setError(err?.response?.data?.message || "Could not place order");
    } finally {
      setLoading(false);
    }
  };

  const payNow = async () => {
    if (!placedOrder) return;
    setLoading(true);
    try {
      const { data } = await api.post(`/orders/${placedOrder.orderId}/pay`);
      setPlacedOrder(data);
    } finally {
      setLoading(false);
    }
  };

  if (error && !counter) {
    return <div className="min-h-screen flex items-center justify-center text-red-600">{error}</div>;
  }

  if (placedOrder) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-8 flex justify-center">
        <div className="bg-white rounded-xl shadow-md w-full max-w-md p-6">
          <h1 className="text-xl font-bold text-indigo-700 mb-1">Digital Bill</h1>
          <p className="text-sm text-slate-500 mb-4">Order ID: {placedOrder.orderId}</p>
          <div className="divide-y divide-slate-100 mb-4">
            {placedOrder.items.map((it, i) => (
              <div key={i} className="flex justify-between py-2 text-sm">
                <span>
                  {it.name} × {it.quantity}
                </span>
                <span>₹{it.price * it.quantity}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between font-semibold text-slate-800 border-t pt-3">
            <span>Total</span>
            <span>₹{placedOrder.totalAmount}</span>
          </div>

          {placedOrder.paymentStatus !== "PAID" ? (
            <button
              onClick={payNow}
              disabled={loading}
              className="mt-6 w-full bg-emerald-600 text-white rounded-lg py-2.5 font-medium hover:bg-emerald-700 disabled:opacity-50"
            >
              {loading ? "Processing..." : "Pay Now (simulated)"}
            </button>
          ) : (
            <button
              onClick={() => navigate(`/track/${placedOrder.orderId}`)}
              className="mt-6 w-full bg-indigo-600 text-white rounded-lg py-2.5 font-medium hover:bg-indigo-700"
            >
              Track my order →
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6">
      <div className="max-w-md mx-auto">
        <h1 className="text-xl font-bold text-indigo-700">QuickQ</h1>
        <p className="text-sm text-slate-500 mb-4">
          {counter ? `${counter.label} · ${counter.location}` : "Loading counter..."}
        </p>

        <input
          placeholder="Your name (optional)"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          className="w-full mb-4 border border-slate-300 rounded-lg px-3 py-2 bg-white"
        />

        <div className="space-y-3">
          {menu.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-lg shadow-sm p-3 flex items-center justify-between"
            >
              <div>
                <p className="font-medium text-slate-800">{item.name}</p>
                <p className="text-xs text-slate-500">{item.description}</p>
                <p className="text-sm text-indigo-600 font-semibold">₹{item.price}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQty(item._id, -1)}
                  className="w-7 h-7 rounded-full bg-slate-100 text-slate-700"
                >
                  −
                </button>
                <span className="w-5 text-center">{cart[item._id] || 0}</span>
                <button
                  onClick={() => updateQty(item._id, 1)}
                  className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700"
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>

        {error && <p className="text-sm text-red-600 mt-3">{error}</p>}

        {cartItems.length > 0 && (
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 flex items-center justify-between max-w-md mx-auto">
            <span className="font-semibold text-slate-800">Total: ₹{total}</span>
            <button
              onClick={placeOrder}
              disabled={loading}
              className="bg-indigo-600 text-white rounded-lg px-5 py-2 font-medium hover:bg-indigo-700 disabled:opacity-50"
            >
              {loading ? "Placing..." : "Confirm Order"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
