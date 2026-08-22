import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { socket } from "../lib/socket";
import { useAuth } from "../context/AuthContext";
import type { Order, OrderStatus } from "../lib/types";

const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  NEW: "ACCEPTED",
  ACCEPTED: "PREPARING",
  PREPARING: "READY",
};

export default function StaffDashboard() {
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [validateInput, setValidateInput] = useState("");
  const [validateMsg, setValidateMsg] = useState("");

  const refresh = () => api.get("/orders").then((res) => setOrders(res.data));

  useEffect(() => {
    refresh();
    socket.on("order:new", refresh);
    socket.on("order:updated", refresh);
    return () => {
      socket.off("order:new", refresh);
      socket.off("order:updated", refresh);
    };
  }, []);

  const advanceStatus = async (order: Order) => {
    const next = NEXT_STATUS[order.status];
    if (!next) return;
    await api.patch(`/orders/${order.orderId}/status`, { status: next });
  };

  const validateAndComplete = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidateMsg("");
    try {
      await api.post(`/orders/${validateInput.trim()}/validate`);
      setValidateMsg(`✅ ${validateInput.trim()} validated and marked collected.`);
      setValidateInput("");
    } catch (err: any) {
      setValidateMsg(`❌ ${err?.response?.data?.message || "Validation failed"}`);
    }
  };

  const activeOrders = orders.filter((o) => o.status !== "COMPLETED" && o.status !== "CANCELLED");

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-indigo-700">QuickQ Kitchen</h1>
        <div className="flex items-center gap-4 text-sm">
          <span className="text-slate-500">Hi, {user?.name}</span>
          <button onClick={logout} className="text-red-600 font-medium">
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-6">
        <form onSubmit={validateAndComplete} className="bg-white rounded-xl shadow-sm p-4 mb-6 flex gap-2">
          <input
            placeholder="Enter order ID shown on customer's screen (e.g. QQ-2026-08124)"
            value={validateInput}
            onChange={(e) => setValidateInput(e.target.value)}
            className="flex-1 border rounded-lg px-3 py-2 text-sm"
          />
          <button className="bg-emerald-600 text-white rounded-lg px-4 py-2 text-sm font-medium">
            Validate & Collect
          </button>
        </form>
        {validateMsg && <p className="text-sm mb-4">{validateMsg}</p>}

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {activeOrders.map((o) => (
            <div key={o._id} className="bg-white rounded-xl shadow-sm p-4">
              <div className="flex justify-between items-start mb-2">
                <p className="font-semibold text-slate-800">{o.orderId}</p>
                <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 text-xs font-medium">
                  {o.status}
                </span>
              </div>
              <p className="text-xs text-slate-500 mb-2">{o.customerName}</p>
              <ul className="text-sm text-slate-700 mb-3 space-y-0.5">
                {o.items.map((it, i) => (
                  <li key={i}>
                    {it.name} × {it.quantity}
                  </li>
                ))}
              </ul>
              {NEXT_STATUS[o.status] && (
                <button
                  onClick={() => advanceStatus(o)}
                  className="w-full bg-indigo-600 text-white rounded-lg py-1.5 text-sm font-medium"
                >
                  Mark {NEXT_STATUS[o.status]}
                </button>
              )}
              {o.status === "READY" && <p className="text-xs text-emerald-600 font-medium">Awaiting collection</p>}
            </div>
          ))}
          {activeOrders.length === 0 && <p className="text-slate-400 text-sm">No active orders.</p>}
        </div>
      </div>
    </div>
  );
}
