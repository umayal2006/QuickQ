import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AdminLayout } from "@/components/AdminLayout";
import {
  HeadphonesIcon,
  DollarSign,
  CreditCard,
  ShieldCheck,
  TrendingUp,
  Users,
  Store,
} from "lucide-react";
import { api } from "@/lib/api";

const StatCard = ({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string | number;
  icon: React.ElementType;
}) => (
  <div className="stat-card">
    <div className="flex items-center justify-between">
      <span className="stat-label">{label}</span>
      {Icon && (
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="w-4 h-4 text-primary" />
        </div>
      )}
    </div>
    <div className="mt-2">
      <span className="stat-value">{value}</span>
    </div>
  </div>
);

const AdminCard = ({
  title,
  description,
  icon: Icon,
  to,
  stats,
}: {
  title: string;
  description: string;
  icon: React.ElementType;
  to: string;
  stats?: { label: string; value: string | number };
}) => (
  <Link to={to} className="group admin-card-interactive block">
    <div className="flex items-start justify-between mb-4">
      <div className="w-14 h-14 rounded-xl flex items-center justify-center bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
        <Icon className="w-7 h-7" />
      </div>
      {stats && (
        <div className="text-right">
          <p className="text-2xl font-bold text-foreground">{stats.value}</p>
          <p className="text-xs text-muted-foreground">{stats.label}</p>
        </div>
      )}
    </div>
    <h3 className="text-lg font-semibold text-foreground mb-1">{title}</h3>
    <p className="text-sm text-muted-foreground">{description}</p>
  </Link>
);

const AdminDashboard = () => {
  const [helpDeskTicketsCount, setHelpDeskTicketsCount] = useState(0);
  const [totalFees, setTotalFees] = useState(0);
  const [totalSubscriptions, setTotalSubscriptions] = useState(0);
  const [pendingVerifications, setPendingVerifications] = useState(0);
  const [merchantVerifications, setMerchantVerifications] = useState<
    { id: number; shopId: string; shopName: string; isVerified: boolean }[]
  >([]);

  useEffect(() => {
    api.adminDashboard().then((data) => {
      setHelpDeskTicketsCount(data.helpDeskTicketsCount);
      setTotalFees(data.totalFeeEarned);
      setTotalSubscriptions(
        data.totalCustomerSubscriptionEarnings + data.totalMerchantSubscriptionEarnings
      );
      setPendingVerifications(data.pendingVerificationsCount);
      setMerchantVerifications(data.merchantVerifications);
    });
  }, []);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="admin-card bg-gradient-to-br from-primary to-primary/80">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-primary-foreground mb-1">
                Welcome to QuickQ Admin Portal
              </h2>
              <p className="text-primary-foreground/80">
                Monitor support, revenue, subscriptions, and merchant verification.
              </p>
            </div>
            <div className="hidden md:block">
              <div className="w-20 h-20 rounded-2xl bg-primary-foreground/10 flex items-center justify-center">
                <TrendingUp className="w-10 h-10 text-primary-foreground" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard
            label="Pending Tickets"
            value={helpDeskTicketsCount}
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

        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">Modules</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <AdminCard
              title="Help Desk"
              description="Manage user support tickets"
              icon={HeadphonesIcon}
              to="/admin/help-desk"
              stats={{ label: "Open Tickets", value: helpDeskTicketsCount }}
            />
            <AdminCard
              title="Fee Collection"
              description="Track platform earnings"
              icon={DollarSign}
              to="/admin/fee-collection"
              stats={{ label: "Total Earned", value: `₹${totalFees}` }}
            />
            <AdminCard
              title="Subscriptions"
              description="Monitor subscription revenue"
              icon={CreditCard}
              to="/admin/subscriptions"
              stats={{ label: "Revenue", value: `₹${totalSubscriptions}` }}
            />
            <AdminCard
              title="Verification Portal"
              description="Verify merchant documents"
              icon={ShieldCheck}
              to="/admin/verification"
              stats={{ label: "Pending", value: pendingVerifications }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="admin-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Recent Support</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              View and respond to tickets in Help Desk.
            </p>
          </div>
          <div className="admin-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Store className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Pending Verifications</h3>
            </div>
            <div className="space-y-2">
              {merchantVerifications
                .filter((m) => !m.isVerified)
                .slice(0, 3)
                .map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between py-2 border-b border-border last:border-0"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">{m.shopName}</p>
                      <p className="text-xs text-muted-foreground">{m.shopId}</p>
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

export default AdminDashboard;
