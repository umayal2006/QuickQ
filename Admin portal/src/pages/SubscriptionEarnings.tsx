import { useState } from "react";
import { AdminLayout } from "@/components/AdminLayout";
import { DataTable } from "@/components/DataTable";
import { StatCard } from "@/components/StatCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  customerSubscriptions, 
  merchantSubscriptions, 
  CUSTOMER_SUBSCRIPTION_FEE,
  getTotalCustomerSubscriptionEarnings,
  getTotalMerchantSubscriptionEarnings,
  CustomerSubscription,
  MerchantSubscription 
} from "@/data/mockData";
import { Users, Store, CreditCard, Calendar, DollarSign } from "lucide-react";

const SubscriptionEarnings = () => {
  const [activeTab, setActiveTab] = useState("customer");
  
  const totalCustomerEarnings = getTotalCustomerSubscriptionEarnings();
  const totalMerchantEarnings = getTotalMerchantSubscriptionEarnings();
  const grandTotal = totalCustomerEarnings + totalMerchantEarnings;

  const customerColumns = [
    {
      key: "id",
      header: "S. No",
      render: (_: CustomerSubscription, index: number) => index + 1,
    },
    {
      key: "customerName",
      header: "Customer Name",
      render: (item: CustomerSubscription) => (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-info/10 flex items-center justify-center">
            <Users className="w-4 h-4 text-info" />
          </div>
          <span className="font-medium">{item.customerName}</span>
        </div>
      ),
    },
    {
      key: "transactionId",
      header: "Transaction ID",
      render: (item: CustomerSubscription) => (
        <span className="font-mono text-sm bg-muted px-2 py-1 rounded">{item.transactionId}</span>
      ),
    },
    {
      key: "subscribedDate",
      header: "Subscribed Date",
      render: (item: CustomerSubscription) => (
        <div className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="w-4 h-4" />
          {new Date(item.subscribedDate).toLocaleDateString("en-IN")}
        </div>
      ),
    },
    {
      key: "expiresOn",
      header: "Expires On",
      render: (item: CustomerSubscription) => {
        const expiryDate = new Date(item.expiresOn);
        const isExpiringSoon = expiryDate <= new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
        return (
          <span className={isExpiringSoon ? "badge-warning" : "badge-success"}>
            {expiryDate.toLocaleDateString("en-IN")}
          </span>
        );
      },
    },
  ];

  const merchantColumns = [
    {
      key: "id",
      header: "S. No",
      render: (_: MerchantSubscription, index: number) => index + 1,
    },
    {
      key: "merchantName",
      header: "Merchant Name",
      render: (item: MerchantSubscription) => (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-warning/10 flex items-center justify-center">
            <Store className="w-4 h-4 text-warning" />
          </div>
          <span className="font-medium">{item.merchantName}</span>
        </div>
      ),
    },
    {
      key: "billingCounters",
      header: "Number of Billing Counters",
      render: (item: MerchantSubscription) => (
        <span className="font-semibold">{item.billingCounters}</span>
      ),
    },
    {
      key: "subscriptionPerCounter",
      header: "Subscription Amount Per Counter",
      render: (item: MerchantSubscription) => (
        <span className="text-muted-foreground">₹{item.subscriptionPerCounter}</span>
      ),
    },
    {
      key: "totalAmount",
      header: "Total Amount",
      render: (item: MerchantSubscription) => (
        <span className="font-bold text-accent">₹{item.totalAmount.toLocaleString()}</span>
      ),
    },
  ];

  return (
    <AdminLayout title="Subscription Earnings">
      <div className="space-y-6">
        {/* Header Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard 
            label="Customer Subscriptions" 
            value={`₹${totalCustomerEarnings.toLocaleString()}`} 
            icon={Users}
          />
          <StatCard 
            label="Merchant Subscriptions" 
            value={`₹${totalMerchantEarnings.toLocaleString()}`} 
            icon={Store}
          />
          <StatCard 
            label="Grand Total" 
            value={`₹${grandTotal.toLocaleString()}`} 
            icon={CreditCard}
            className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20"
          />
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="customer" className="gap-2">
              <Users className="w-4 h-4" />
              Customer Subscription
            </TabsTrigger>
            <TabsTrigger value="merchant" className="gap-2">
              <Store className="w-4 h-4" />
              Merchant Subscription
            </TabsTrigger>
          </TabsList>

          <TabsContent value="customer" className="space-y-4 mt-6">
            <DataTable 
              data={customerSubscriptions} 
              columns={customerColumns}
              emptyMessage="No customer subscriptions found"
            />
            
            {/* Customer Summary */}
            <div className="admin-card bg-info/5 border-info/20">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">
                    Total Number of Subscribers × Subscription Fee
                  </p>
                  <p className="text-lg font-medium text-foreground">
                    {customerSubscriptions.length} × ₹{CUSTOMER_SUBSCRIPTION_FEE} = 
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground uppercase">Total Paid Amount</p>
                  <p className="text-2xl font-bold text-info">
                    ₹{totalCustomerEarnings.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="merchant" className="space-y-4 mt-6">
            <DataTable 
              data={merchantSubscriptions} 
              columns={merchantColumns}
              emptyMessage="No merchant subscriptions found"
            />
            
            {/* Merchant Summary */}
            <div className="admin-card bg-warning/5 border-warning/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-warning flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-warning-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Grand Total Subscription Earnings</p>
                    <p className="text-xs text-muted-foreground">From all merchant subscriptions</p>
                  </div>
                </div>
                <p className="text-3xl font-bold text-warning">
                  ₹{totalMerchantEarnings.toLocaleString()}
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
};

export default SubscriptionEarnings;
