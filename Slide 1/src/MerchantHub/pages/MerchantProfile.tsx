import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { ArrowLeft, User, Wallet, History, CreditCard, Store, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const MerchantProfile = () => {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    storeName: "",
    storeId: "",
    credits: 0,
    subscriptionPlan: "",
    billingCounters: 0,
  });
  const [recentHistory, setRecentHistory] = useState<
    { id: number; date: string; type: string; amount: number; points?: number; description?: string }[]
  >([]);

  useEffect(() => {
    api.merchantProfile().then((data) => {
      setProfile({
        name: data.name,
        email: data.email,
        phone: data.phone,
        storeName: data.storeName,
        storeId: data.storeId,
        credits: data.credits,
        subscriptionPlan: data.subscriptionPlan,
        billingCounters: data.billingCounters,
      });
      setRecentHistory(data.recentHistory);
    });
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <header className="gradient-primary text-primary-foreground py-4 px-6 shadow-lg">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary-foreground/20 rounded-lg">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-xl">Merchant Profile</h1>
              <p className="text-xs text-primary-foreground/80">Personal data & history</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" asChild className="text-primary-foreground hover:bg-primary-foreground/20">
            <Link to="/merchant">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Link>
          </Button>
        </div>
      </header>

      <main className="container mx-auto py-8 px-4 max-w-4xl">
        <div className="space-y-6">
          {/* Personal data */}
          <div className="dashboard-card">
            <h2 className="font-bold text-xl text-foreground mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-primary" />
              Personal Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Full Name</p>
                <p className="font-medium">{profile.name}</p>
              </div>
              <div className="p-3 bg-muted rounded-lg flex items-center gap-2">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Email</p>
                  <p className="font-medium">{profile.email}</p>
                </div>
              </div>
              <div className="p-3 bg-muted rounded-lg flex items-center gap-2">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Phone</p>
                  <p className="font-medium">{profile.phone}</p>
                </div>
              </div>
              <div className="p-3 bg-muted rounded-lg flex items-center gap-2">
                <Store className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Store</p>
                  <p className="font-medium">{profile.storeName} ({profile.storeId})</p>
                </div>
              </div>
            </div>
          </div>

          {/* Credits */}
          <div className="dashboard-card">
            <h2 className="font-bold text-xl text-foreground mb-4 flex items-center gap-2">
              <Wallet className="w-5 h-5 text-primary" />
              Credits & Subscription
            </h2>
            <div className="flex flex-wrap gap-4">
              <div className="p-4 bg-primary/10 rounded-xl border-2 border-primary/20 flex-1 min-w-[180px]">
                <p className="text-sm text-muted-foreground mb-1">Available Credits</p>
                <p className="text-2xl font-bold text-primary">₹{profile.credits.toLocaleString()}</p>
              </div>
              <div className="p-4 bg-muted rounded-xl flex-1 min-w-[180px]">
                <p className="text-sm text-muted-foreground mb-1">Plan</p>
                <p className="text-lg font-semibold">{profile.subscriptionPlan}</p>
                <p className="text-xs text-muted-foreground">{profile.billingCounters} billing counters</p>
              </div>
            </div>
          </div>

          {/* History */}
          <div className="dashboard-card">
            <h2 className="font-bold text-xl text-foreground mb-4 flex items-center gap-2">
              <History className="w-5 h-5 text-primary" />
              Recent History
            </h2>
            <div className="rounded-lg border overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="table-header">
                    <th className="text-left font-semibold px-4 py-3">Date</th>
                    <th className="text-left font-semibold px-4 py-3">Type</th>
                    <th className="text-right font-semibold px-4 py-3">Amount</th>
                    <th className="text-left font-semibold px-4 py-3">Details</th>
                  </tr>
                </thead>
                <tbody>
                  {recentHistory.map((row) => (
                    <tr key={row.id} className="table-row-interactive border-b border-border last:border-0">
                      <td className="px-4 py-3">{row.date}</td>
                      <td className="px-4 py-3 font-medium">{row.type}</td>
                      <td className={`px-4 py-3 text-right font-semibold ${row.amount >= 0 ? "text-primary" : "text-destructive"}`}>
                        {row.amount >= 0 ? "+" : ""}₹{Math.abs(row.amount)}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {"points" in row ? `${row.points} pts` : row.description ?? "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MerchantProfile;
