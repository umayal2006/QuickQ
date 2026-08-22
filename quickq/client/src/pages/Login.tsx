import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../lib/api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("admin@quickq.dev");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await api.post("/auth/login", { email, password });
      login(data.token, data.user);
      navigate(data.user.role === "admin" ? "/admin" : "/staff");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <form onSubmit={submit} className="bg-white shadow-md rounded-xl p-8 w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-bold text-indigo-700 text-center">QuickQ Login</h1>
        <p className="text-xs text-slate-500 text-center">
          Demo: admin@quickq.dev / staff@quickq.dev, password: password123
        </p>
        <div>
          <label className="text-sm font-medium text-slate-700">Email</label>
          <input
            className="w-full mt-1 border border-slate-300 rounded-lg px-3 py-2"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">Password</label>
          <input
            type="password"
            className="w-full mt-1 border border-slate-300 rounded-lg px-3 py-2"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button className="w-full bg-indigo-600 text-white rounded-lg py-2.5 font-medium hover:bg-indigo-700">
          Sign in
        </button>
      </form>
    </div>
  );
}
