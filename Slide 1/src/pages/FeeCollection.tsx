import { useEffect, useState } from "react";
import { AdminLayout } from "@/components/AdminLayout";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DollarSign,
  Store,
  Eye,
  Wallet,
  CreditCard,
  Banknote,
} from "lucide-react";
import { api } from "@/lib/api";

type PaymentMode = "UPI" | "Card" | "Cash";

interface MerchantFeeOverviewItem {
  id: number;
  shopId: string;
  shopName: string;
  transactionsDone: number;
}

interface MerchantTransaction {
  id: number;
  transactionId: string;
  amountPaid: number;
  modeOfPayment: PaymentMode;
  feeCollected: number;
}

const paymentModeIcon: Record<PaymentMode, React.ElementType> = {
  UPI: Wallet,
  Card: CreditCard,
  Cash: Banknote,
};

const FeeCollection = () => {
  const [selectedMerchant, setSelectedMerchant] =
    useState<MerchantFeeOverviewItem | null>(null);
  const [feeCollectionTotalEarned, setFeeCollectionTotalEarned] = useState(0);
  const [feeCollectionLastUpdated, setFeeCollectionLastUpdated] = useState("");
  const [merchantFeeOverview, setMerchantFeeOverview] = useState<MerchantFeeOverviewItem[]>([]);
  const [transactions, setTransactions] = useState<MerchantTransaction[]>([]);

  useEffect(() => {
    api.feeCollection().then((data) => {
      setFeeCollectionTotalEarned(data.totalEarned);
      setFeeCollectionLastUpdated(data.lastUpdated);
      setMerchantFeeOverview(data.merchants);
    });
  }, []);

  useEffect(() => {
    if (!selectedMerchant) {
      setTransactions([]);
      return;
    }
    api.feeTransactions(selectedMerchant.shopId).then((rows) =>
      setTransactions(rows as MerchantTransaction[])
    );
  }, [selectedMerchant]);

  const totalFeeCollected = transactions.reduce((sum, t) => sum + t.feeCollected, 0);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="admin-card relative">
            <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground">Total Earned</p>
            <p className="text-2xl font-bold text-foreground mt-1">
              ₹{feeCollectionTotalEarned.toLocaleString()}
            </p>
          </div>
          <div className="admin-card">
            <p className="text-sm text-muted-foreground">Last Updated On</p>
            <p className="text-2xl font-bold text-foreground mt-1">
              {feeCollectionLastUpdated}
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Merchant Fee Overview
          </h3>
          <div className="admin-card border border-border rounded-xl overflow-hidden p-0">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead>S. NO</TableHead>
                  <TableHead>SHOP ID</TableHead>
                  <TableHead>SHOP NAME</TableHead>
                  <TableHead>TRANSACTIONS DONE</TableHead>
                  <TableHead className="text-right">VIEW</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {merchantFeeOverview.map((row) => (
                  <TableRow key={row.id} className="border-border">
                    <TableCell className="font-medium text-foreground">{row.id}</TableCell>
                    <TableCell>
                      <span className="inline-flex rounded-full px-2.5 py-0.5 bg-muted text-foreground text-sm font-medium">
                        {row.shopId}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Store className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-foreground">{row.shopName}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-foreground">{row.transactionsDone}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="secondary"
                        size="sm"
                        className="rounded-lg gap-2 bg-muted hover:bg-muted/80 text-foreground"
                        onClick={() => setSelectedMerchant(row)}
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>

      <Dialog open={!!selectedMerchant} onOpenChange={(open) => !open && setSelectedMerchant(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <Store className="w-5 h-5 text-primary" />
              </div>
              Transaction Details - {selectedMerchant?.shopName ?? ""}
            </DialogTitle>
          </DialogHeader>
          {selectedMerchant && (
            <>
              <div className="grid grid-cols-2 gap-6 py-4 border-b border-border">
                <div>
                  <p className="text-sm text-muted-foreground">SHOP ID</p>
                  <p className="text-lg font-bold text-foreground">{selectedMerchant.shopId}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">TOTAL TRANSACTIONS</p>
                  <p className="text-lg font-bold text-foreground">{selectedMerchant.transactionsDone}</p>
                </div>
              </div>

              <div className="py-4">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border hover:bg-transparent">
                      <TableHead>S. NO</TableHead>
                      <TableHead>TRANSACTION ID</TableHead>
                      <TableHead className="text-right">AMOUNT PAID</TableHead>
                      <TableHead className="text-center">MODE OF PAYMENT</TableHead>
                      <TableHead className="text-right">FEE & CHARGE COLLECTED</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions.map((t) => {
                      const ModeIcon = paymentModeIcon[t.modeOfPayment] ?? Wallet;
                      return (
                        <TableRow key={t.id} className="border-border">
                          <TableCell className="font-medium text-foreground">{t.id}</TableCell>
                          <TableCell className="text-foreground">{t.transactionId}</TableCell>
                          <TableCell className="text-right font-medium text-foreground">
                            ₹{t.amountPaid.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center gap-2">
                              <ModeIcon className="w-4 h-4 text-muted-foreground" />
                              <span className="text-foreground">{t.modeOfPayment}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-right font-medium text-primary">
                            ₹{t.feeCollected.toLocaleString()}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>

              <div className="flex items-center justify-between rounded-lg bg-primary/10 px-4 py-4 mt-4">
                <div>
                  <p className="text-sm text-muted-foreground">Total Fee/Charge Collected</p>
                  <p className="text-xl font-bold text-primary">₹{totalFeeCollected.toLocaleString()}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-primary-foreground" />
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
};

export default FeeCollection;
