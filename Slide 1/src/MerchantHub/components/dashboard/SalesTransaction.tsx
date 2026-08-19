import { useEffect, useState } from "react";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { api } from "@/lib/api";

interface Transaction {
  id: number;
  customerName: string;
  modeOfPayment: string;
  subscription: string;
  paid: number;
  points: number;
}

interface SalesTransactionProps {
  onBack: () => void;
}

const SalesTransaction = ({ onBack }: SalesTransactionProps) => {
  const [isPremium, setIsPremium] = useState(true);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [newTransaction, setNewTransaction] = useState({
    customerName: "",
    modeOfPayment: "",
    subscription: "",
    paid: "",
  });

  useEffect(() => {
    api.merchantSales().then(setTransactions);
  }, []);

  const handleAddTransaction = async () => {
    if (!newTransaction.customerName || !newTransaction.modeOfPayment || !newTransaction.paid) {
      return;
    }

    const paid = parseFloat(newTransaction.paid);
    const created = await api.addSale({
      customerName: newTransaction.customerName,
      modeOfPayment: newTransaction.modeOfPayment,
      subscription: newTransaction.subscription || "None",
      paid,
      isPremium,
    });
    setTransactions([...transactions, created]);
    setNewTransaction({
      customerName: "",
      modeOfPayment: "",
      subscription: "",
      paid: "",
    });
  };

  const handleRemoveTransaction = async (id: number) => {
    await api.deleteSale(id);
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const totalAmount = transactions.reduce((sum, t) => sum + t.points, 0);

  return (
    <div className="animate-fade-in">
      <Button
        variant="ghost"
        onClick={onBack}
        className="mb-6 text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Dashboard
      </Button>

      <div className="dashboard-card mb-6">
        <h2 className="font-bold text-2xl text-foreground mb-6">
          Sales & Transactions
        </h2>

        <div className="flex items-center gap-4 p-4 bg-accent rounded-lg mb-6">
          <div className="flex items-center gap-3">
            <Switch
              id="premium"
              checked={isPremium}
              onCheckedChange={setIsPremium}
            />
            <Label htmlFor="premium" className="font-medium cursor-pointer">
              Is this a Premium Merchant?
            </Label>
          </div>
          {isPremium && (
            <span className="px-3 py-1 bg-primary text-primary-foreground text-sm font-medium rounded-full">
              Premium (1.5x Points)
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6 p-4 bg-muted rounded-lg">
          <div>
            <Label className="text-sm font-medium mb-2 block">Customer Name</Label>
            <Input
              placeholder="Enter name"
              value={newTransaction.customerName}
              onChange={(e) =>
                setNewTransaction({ ...newTransaction, customerName: e.target.value })
              }
            />
          </div>
          <div>
            <Label className="text-sm font-medium mb-2 block">Mode of Payment</Label>
            <Select
              value={newTransaction.modeOfPayment}
              onValueChange={(value) =>
                setNewTransaction({ ...newTransaction, modeOfPayment: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Cash">Cash</SelectItem>
                <SelectItem value="Card">Card</SelectItem>
                <SelectItem value="UPI">UPI</SelectItem>
                <SelectItem value="Net Banking">Net Banking</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-sm font-medium mb-2 block">Subscription</Label>
            <Select
              value={newTransaction.subscription}
              onValueChange={(value) =>
                setNewTransaction({ ...newTransaction, subscription: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="None">None</SelectItem>
                <SelectItem value="Monthly">Monthly</SelectItem>
                <SelectItem value="Yearly">Yearly</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-sm font-medium mb-2 block">Amount Paid (₹)</Label>
            <Input
              type="number"
              placeholder="0.00"
              value={newTransaction.paid}
              onChange={(e) =>
                setNewTransaction({ ...newTransaction, paid: e.target.value })
              }
            />
          </div>
          <div className="flex items-end">
            <Button onClick={handleAddTransaction} className="w-full">
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </div>
        </div>

        <div className="rounded-lg border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="table-header">
                <TableHead className="font-semibold">S.No</TableHead>
                <TableHead className="font-semibold">Customer Name</TableHead>
                <TableHead className="font-semibold">Mode of Payment</TableHead>
                <TableHead className="font-semibold">Subscription</TableHead>
                <TableHead className="font-semibold text-right">Paid (₹)</TableHead>
                <TableHead className="font-semibold text-right">Points</TableHead>
                <TableHead className="font-semibold text-center">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                    No transactions yet. Add a transaction above.
                  </TableCell>
                </TableRow>
              ) : (
                transactions.map((transaction, index) => (
                  <TableRow key={transaction.id} className="table-row-interactive">
                    <TableCell>{index + 1}</TableCell>
                    <TableCell className="font-medium">{transaction.customerName}</TableCell>
                    <TableCell>{transaction.modeOfPayment}</TableCell>
                    <TableCell>{transaction.subscription}</TableCell>
                    <TableCell className="text-right">₹{transaction.paid.toFixed(2)}</TableCell>
                    <TableCell className="text-right font-semibold text-primary">
                      {transaction.points.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveTransaction(transaction.id)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {transactions.length > 0 && (
          <div className="mt-6 p-4 bg-primary/10 rounded-lg flex justify-between items-center">
            <span className="font-semibold text-lg">
              Total Amount to be Paid
            </span>
            <span className="font-bold text-2xl text-primary">
              ₹{totalAmount.toFixed(2)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default SalesTransaction;
