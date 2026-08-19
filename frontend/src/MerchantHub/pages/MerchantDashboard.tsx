import { useState } from "react";
import { Link } from "react-router-dom";
import { CreditCard, Package, Receipt, Wallet, User } from "lucide-react";
import DashboardCard from "../components/dashboard/DashboardCard";
import SalesTransaction from "../components/dashboard/SalesTransaction";
import InventoryManagement from "../components/dashboard/InventoryManagement";
import FeeCharges from "../components/dashboard/FeeCharges";
import Subscription from "../components/dashboard/Subscription";

type ActiveSection = "dashboard" | "sales" | "inventory" | "fees" | "subscription";

const MerchantDashboard = () => {
  const [activeSection, setActiveSection] = useState<ActiveSection>("dashboard");

  const renderContent = () => {
    switch (activeSection) {
      case "sales":
        return <SalesTransaction onBack={() => setActiveSection("dashboard")} />;
      case "inventory":
        return <InventoryManagement onBack={() => setActiveSection("dashboard")} />;
      case "fees":
        return <FeeCharges onBack={() => setActiveSection("dashboard")} />;
      case "subscription":
        return <Subscription onBack={() => setActiveSection("dashboard")} />;
      default:
        return (
          <div className="animate-fade-in">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h1 className="font-bold text-3xl text-foreground mb-2">
                  Merchant Dashboard
                </h1>
                <p className="text-muted-foreground">
                  Manage your business operations from one place
                </p>
              </div>
              <Link
                to="/merchant/profile"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <User className="w-5 h-5" />
                My Profile
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <DashboardCard
                title="Sales & Transactions"
                description="Track customer transactions, payments, and earn points"
                icon={Receipt}
                onClick={() => setActiveSection("sales")}
                colorClass="bg-primary"
              />
              <DashboardCard
                title="Inventory Management"
                description="Manage your product catalog across categories"
                icon={Package}
                onClick={() => setActiveSection("inventory")}
                colorClass="bg-success"
              />
              <DashboardCard
                title="Fee & Charges"
                description="View platform fees based on payment modes"
                icon={Wallet}
                onClick={() => setActiveSection("fees")}
                colorClass="bg-warning"
              />
              <DashboardCard
                title="Subscription"
                description="Choose monthly or yearly billing plans"
                icon={CreditCard}
                onClick={() => setActiveSection("subscription")}
                colorClass="bg-destructive"
              />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="gradient-primary text-primary-foreground py-4 px-6 shadow-lg">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary-foreground/20 rounded-lg">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-xl">QuickQ Merchant Hub</h1>
              <p className="text-xs text-primary-foreground/80">Smart Business Management</p>
            </div>
          </div>
          <Link
            to="/"
            className="text-sm text-primary-foreground/90 hover:text-primary-foreground"
          >
            Back to Home
          </Link>
        </div>
      </header>

      <main className="container mx-auto py-8 px-4">
        {renderContent()}
      </main>
    </div>
  );
};

export default MerchantDashboard;
