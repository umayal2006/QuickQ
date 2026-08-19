import { AdminLayout } from "@/components/AdminLayout";
import { AdminCard } from "@/components/AdminCard";
import { StatCard } from "@/components/StatCard";
import { HeadphonesIcon, DollarSign, CreditCard, ShieldCheck, TrendingUp, Users, Store } from "lucide-react";
import { 
  helpDeskTickets, 
  getTotalFeeEarned, 
  getTotalCustomerSubscriptionEarnings,
  getTotalMerchantSubscriptionEarnings,
  merchantVerifications
} from "@/data/mockData";

const Index = () => {
  const pendingTickets = helpDeskTickets.length;
  const totalFees = getTotalFeeEarned();
  const totalSubscriptions = getTotalCustomerSubscriptionEarnings() + getTotalMerchantSubscriptionEarnings();
  const pendingVerifications = merchantVerifications.filter(m => !m.isVerified).length;

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="admin-card bg-gradient-to-br from-primary to-primary/80">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-primary-foreground mb-1">
                Welcome to QuickQ Admin Portal
              </h2>
              <p className="text-primary-foreground/80">
                Complete control over support, revenue tracking, subscriptions, and merchant verification.
              </p>
            </div>
            <div className="hidden md:block">
              <div className="w-20 h-20 rounded-2xl bg-primary-foreground/10 flex items-center justify-center">
                <TrendingUp className="w-10 h-10 text-primary-foreground" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard 
            label="Pending Tickets" 
            value={pendingTickets} 
            icon={HeadphonesIcon}
          />
          <StatCard 
            label="Total Fee Earned" 
            value={`₹${totalFees.toLocaleString()}`} 
            icon={DollarSign}
          />
          <StatCard 
            label="Subscription Revenue" 
            value={`₹${totalSubscriptions.toLocaleString()}`} 
            icon={CreditCard}
          />
          <StatCard 
            label="Pending Verifications" 
            value={pendingVerifications} 
            icon={ShieldCheck}
          />
        </div>

        {/* Module Cards */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">Modules</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <AdminCard
              title="Help Desk"
              description="Manage user support tickets and respond to reviews"
              icon={HeadphonesIcon}
              to="/help-desk"
              color="info"
              stats={{ label: "Open Tickets", value: pendingTickets }}
            />
            <AdminCard
              title="Fee & Charge Collection"
              description="Track platform earnings from merchant transactions"
              icon={DollarSign}
              to="/fee-collection"
              color="accent"
              stats={{ label: "Total Earned", value: `₹${totalFees}` }}
            />
            <AdminCard
              title="Subscription Earnings"
              description="Monitor customer and merchant subscription revenue"
              icon={CreditCard}
              to="/subscriptions"
              color="warning"
              stats={{ label: "Revenue", value: `₹${totalSubscriptions}` }}
            />
            <AdminCard
              title="Verification Portal"
              description="Verify merchant documents and onboarding details"
              icon={ShieldCheck}
              to="/verification"
              color="primary"
              stats={{ label: "Pending", value: pendingVerifications }}
            />
          </div>
        </div>

        {/* Quick Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="admin-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-info/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-info" />
              </div>
              <h3 className="font-semibold text-foreground">Recent Support Tickets</h3>
            </div>
            <div className="space-y-3">
              {helpDeskTickets.slice(0, 3).map((ticket) => (
                <div key={ticket.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div>
                    <p className="text-sm font-medium text-foreground">{ticket.userName}</p>
                    <p className="text-xs text-muted-foreground truncate max-w-[200px]">{ticket.review}</p>
                  </div>
                  <span className="badge-info">New</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="admin-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
                <Store className="w-5 h-5 text-warning" />
              </div>
              <h3 className="font-semibold text-foreground">Pending Verifications</h3>
            </div>
            <div className="space-y-3">
              {merchantVerifications.filter(m => !m.isVerified).slice(0, 3).map((merchant) => (
                <div key={merchant.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div>
                    <p className="text-sm font-medium text-foreground">{merchant.shopName}</p>
                    <p className="text-xs text-muted-foreground">{merchant.shopId}</p>
                  </div>
                  <span className="badge-warning">Pending</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Index;
