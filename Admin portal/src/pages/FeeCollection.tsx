import { useState } from "react";
import { AdminLayout } from "@/components/AdminLayout";
import { DataTable } from "@/components/DataTable";
import { StatCard } from "@/components/StatCard";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { shops, shopTransactions, getTotalFeeEarned, Shop, Transaction } from "@/data/mockData";
import { DollarSign, Eye, Store, Calendar, CreditCard, Wallet } from "lucide-react";

const FeeCollection = () => {
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const totalEarned = getTotalFeeEarned();
  const lastUpdated = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const handleViewTransactions = (shop: Shop) => {
    setSelectedShop(shop);
    setIsModalOpen(true);
  };

  const getTransactionsForShop = (shopId: string): Transaction[] => {
    return shopTransactions[shopId] || [];
  };

  const getTotalFeeForShop = (shopId: string): number => {
    const transactions = getTransactionsForShop(shopId);
    return transactions.reduce((sum, t) => sum + t.feeCollected, 0);
  };

  const columns = [
    {
      key: "id",
      header: "S. No",
      render: (_: Shop, index: number) => index + 1,
    },
    {
      key: "shopId",
      header: "Shop ID",
      render: (item: Shop) => (
        <span className="font-mono text-sm bg-muted px-2 py-1 rounded">{item.id}</span>
      ),
    },
    {
      key: "shopName",
      header: "Shop Name",
      render: (item: Shop) => (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
            <Store className="w-4 h-4 text-accent" />
          </div>
          <span className="font-medium">{item.name}</span>
        </div>
      ),
    },
    {
      key: "transactionsDone",
      header: "Transactions Done",
      render: (item: Shop) => (
        <span className="font-semibold text-foreground">{item.transactionsDone}</span>
      ),
    },
    {
      key: "action",
      header: "View",
      render: (item: Shop) => (
        <Button 
          size="sm" 
          variant="outline"
          onClick={() => handleViewTransactions(item)}
          className="gap-2"
        >
          <Eye className="w-4 h-4" />
          View
        </Button>
      ),
    },
  ];

  const transactionColumns = [
    {
      key: "id",
      header: "S. No",
      render: (_: Transaction, index: number) => index + 1,
    },
    {
      key: "transactionId",
      header: "Transaction ID",
      render: (item: Transaction) => (
        <span className="font-mono text-sm">{item.transactionId}</span>
      ),
    },
    {
      key: "amountPaid",
      header: "Amount Paid",
      render: (item: Transaction) => (
        <span className="font-medium">₹{item.amountPaid.toLocaleString()}</span>
      ),
    },
    {
      key: "modeOfPayment",
      header: "Mode of Payment",
      render: (item: Transaction) => {
        const icons: Record<string, typeof CreditCard> = {
          UPI: Wallet,
          Card: CreditCard,
          Cash: DollarSign,
        };
        const Icon = icons[item.modeOfPayment] || DollarSign;
        return (
          <div className="flex items-center gap-2">
            <Icon className="w-4 h-4 text-muted-foreground" />
            <span>{item.modeOfPayment}</span>
          </div>
        );
      },
    },
    {
      key: "feeCollected",
      header: "Fee & Charge Collected",
      render: (item: Transaction) => (
        <span className="font-semibold text-accent">₹{item.feeCollected}</span>
      ),
    },
  ];

  return (
    <AdminLayout title="Fee & Charge Collection">
      <div className="space-y-6">
        {/* Header Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <StatCard 
            label="Total Earned" 
            value={`₹${totalEarned.toLocaleString()}`} 
            icon={DollarSign}
            className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20"
          />
          <div className="stat-card">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span className="stat-label">Last Updated On</span>
            </div>
            <span className="text-lg font-semibold text-foreground mt-2">{lastUpdated}</span>
          </div>
        </div>

        {/* Shops Table */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">Merchant Fee Overview</h3>
          <DataTable 
            data={shops} 
            columns={columns}
            emptyMessage="No shops found"
          />
        </div>
      </div>

      {/* Transaction Details Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Store className="w-5 h-5 text-accent" />
              Transaction Details - {selectedShop?.name}
            </DialogTitle>
          </DialogHeader>
          
          {selectedShop && (
            <div className="space-y-6">
              {/* Shop Info */}
              <div className="p-4 rounded-lg bg-muted/50 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-medium">Shop ID</p>
                  <p className="font-mono font-medium">{selectedShop.id}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-medium">Total Transactions</p>
                  <p className="font-medium">{selectedShop.transactionsDone}</p>
                </div>
              </div>

              {/* Transactions Table */}
              <DataTable 
                data={getTransactionsForShop(selectedShop.id)} 
                columns={transactionColumns}
                emptyMessage="No transactions found"
              />

              {/* Total Summary */}
              <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Fee/Charge Collected</p>
                    <p className="text-2xl font-bold text-accent">
                      ₹{getTotalFeeForShop(selectedShop.id).toLocaleString()}
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-accent-foreground" />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-3 border-t border-accent/20 pt-3">
                  This is the amount the merchant has to pay to the admin/platform. This value is added to the merchant's profile payable amount and represents admin revenue from this merchant.
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
};

export default FeeCollection;
