import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { socket } from "../lib/socket";
import { useAuth } from "../context/AuthContext";
import type { MenuItem, Order } from "../lib/types";

type Tab = "menu" | "orders" | "counters";

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [tab, setTab] = useState<Tab>("orders");
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [counters, setCounters] = useState<any[]>([]);
  const [newItem, setNewItem] = useState({ name: "", price: "", category: "", description: "" });
  const [newCounter, setNewCounter] = useState({ label: "", location: "" });

  const loadAll = () => {
    api.get("/menu").then((res) => setMenu(res.data));
    api.get("/orders").then((res) => setOrders(res.data));
    api.get("/counters").then((res) => setCounters(res.data));
  };

  useEffect(() => {
    loadAll();
    const refresh = () => api.get("/orders").then((res) => setOrders(res.data));
    socket.on("order:new", refresh);
    socket.on("order:updated", refresh);
    return () => {
      socket.off("order:new", refresh);
      socket.off("order:updated", refresh);
    };
  }, []);

  const addItem = async () => {
    if (!newItem.name || !newItem.price || !newItem.category) return;
    await api.post("/menu", { ...newItem, price: Number(newItem.price) });
    setNewItem({ name: "", price: "", category: "", description: "" });
    loadAll();
  };

  const toggleAvailability = async (item: MenuItem) => {
    await api.patch(`/menu/${item._id}/availability`, { isAvailable: !item.isAvailable });
    loadAll();
  };

  const deleteItem = async (id: string) => {
    await api.delete(`/menu/${id}`);
    loadAll();
  };

  const addCounter = async () => {
    if (!newCounter.label) return;
    await api.post("/counters", newCounter);
    setNewCounter({ label: "", location: "" });
    loadAll();
  };

  const todayRevenue = orders
    .filter((o) => o.paymentStatus === "PAID")
    .reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-indigo-700">QuickQ Admin</h1>
        <div className="flex items-center gap-4 text-sm">
          <span className="text-slate-500">Hi, {user?.name}</span>
          <button onClick={logout} className="text-red-600 font-medium">
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-6">
        <div className="grid grid-cols-3 gap-4 mb-6">
          <StatCard label="Total Orders" value={orders.length} />
          <StatCard label="Paid Revenue" value={`₹${todayRevenue}`} />
          <StatCard label="Menu Items" value={menu.length} />
        </div>

        <div className="flex gap-2 mb-4">
          {(["orders", "menu", "counters"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize ${
                tab === t ? "bg-indigo-600 text-white" : "bg-white text-slate-600 border"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === "orders" && (
          <div className="bg-white rounded-xl shadow-sm divide-y">
            {orders.map((o) => (
              <div key={o._id} className="p-4 flex items-center justify-between text-sm">
                <div>
                  <p className="font-medium text-slate-800">
                    {o.orderId} · {o.customerName}
                  </p>
                  <p className="text-slate-500">
                    {o.items.map((i) => `${i.name} x${i.quantity}`).join(", ")}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-slate-700 font-semibold">₹{o.totalAmount}</span>
                  <span className="px-2 py-1 rounded bg-indigo-50 text-indigo-700 text-xs font-medium">
                    {o.status}
                  </span>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      o.paymentStatus === "PAID" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {o.paymentStatus}
                  </span>
                </div>
              </div>
            ))}
            {orders.length === 0 && <p className="p-4 text-slate-400 text-sm">No orders yet.</p>}
          </div>
        )}

        {tab === "menu" && (
          <div>
            <div className="bg-white rounded-xl shadow-sm p-4 mb-4 grid grid-cols-5 gap-2">
              <input
                placeholder="Name"
                value={newItem.name}
                onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                className="border rounded-lg px-2 py-1.5 text-sm"
              />
              <input
                placeholder="Price"
                value={newItem.price}
                onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                className="border rounded-lg px-2 py-1.5 text-sm"
              />
              <input
                placeholder="Category"
                value={newItem.category}
                onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                className="border rounded-lg px-2 py-1.5 text-sm"
              />
              <input
                placeholder="Description"
                value={newItem.description}
                onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                className="border rounded-lg px-2 py-1.5 text-sm"
              />
              <button onClick={addItem} className="bg-indigo-600 text-white rounded-lg text-sm font-medium">
                Add Item
              </button>
            </div>
            <div className="bg-white rounded-xl shadow-sm divide-y">
              {menu.map((item) => (
                <div key={item._id} className="p-4 flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium text-slate-800">
                      {item.name} · ₹{item.price}
                    </p>
                    <p className="text-slate-500">{item.category}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => toggleAvailability(item)}
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        item.isAvailable ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {item.isAvailable ? "Available" : "Unavailable"}
                    </button>
                    <button onClick={() => deleteItem(item._id)} className="text-red-600 text-xs font-medium">
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "counters" && (
          <div>
            <div className="bg-white rounded-xl shadow-sm p-4 mb-4 grid grid-cols-3 gap-2">
              <input
                placeholder="Label (e.g. Table 5)"
                value={newCounter.label}
                onChange={(e) => setNewCounter({ ...newCounter, label: e.target.value })}
                className="border rounded-lg px-2 py-1.5 text-sm"
              />
              <input
                placeholder="Location"
                value={newCounter.location}
                onChange={(e) => setNewCounter({ ...newCounter, location: e.target.value })}
                className="border rounded-lg px-2 py-1.5 text-sm"
              />
              <button onClick={addCounter} className="bg-indigo-600 text-white rounded-lg text-sm font-medium">
                Generate QR
              </button>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {counters.map((c) => (
                <div key={c.counter._id} className="bg-white rounded-xl shadow-sm p-4 text-center">
                  <img src={c.qrDataUrl} alt="QR" className="mx-auto w-32 h-32" />
                  <p className="mt-2 font-medium text-slate-800">{c.counter.label}</p>
                  <p className="text-xs text-slate-500">{c.counter.location}</p>
                  <p className="text-xs text-slate-400 mt-1 break-all">{c.qrPayload}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="text-2xl font-bold text-slate-800">{value}</p>
    </div>
  );
}
