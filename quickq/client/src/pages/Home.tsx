import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-indigo-50 to-white px-6 text-center">
      <h1 className="text-4xl font-bold text-indigo-700 mb-3">QuickQ</h1>
      <p className="text-slate-600 max-w-md mb-8">
        Smart QR-based queue, ordering and billing. Scan the QR code at your counter or table to
        get started, or sign in below if you're staff or admin.
      </p>
      <div className="flex gap-3">
        <Link
          to="/order/cnt-001"
          className="px-5 py-2.5 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700"
        >
          Try demo counter
        </Link>
        <Link
          to="/login"
          className="px-5 py-2.5 rounded-lg border border-indigo-600 text-indigo-600 font-medium hover:bg-indigo-50"
        >
          Staff / Admin login
        </Link>
      </div>
    </div>
  );
}
