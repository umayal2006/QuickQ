import { useState } from "react";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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

interface FeeEntry {
  id: number;
  modeOfPayment: string;
  noOfTransactions: number;
  platformFee: number;
  totalAmount: number;
}

interface FeeChargesProps {
  onBack: () => void;
}

const PLATFORM_FEE_RATES: Record<string, number> = {
  Cash: 0,
  Card: 2.5,
  UPI: 0.5,
  "Net Banking": 1.5,
};

const FeeCharges = ({ onBack }: FeeChargesProps) => {
  const initialEntries: FeeEntry[] = [
    { id: 1, modeOfPayment: "Card", noOfTransactions: 45, platformFee: 112.5, totalAmount: 112.5 },
    { id: 2, modeOfPayment: "UPI", noOfTransactions: 120, platformFee: 60, totalAmount: 60 },
    { id: 3, modeOfPayment: "Net Banking", noOfTransactions: 25, platformFee: 37.5, totalAmount: 37.5 },
    { id: 4, modeOfPayment: "Cash", noOfTransactions: 80, platformFee: 0, totalAmount: 0 },
  ];
  const [feeEntries, setFeeEntries] = useState<FeeEntry[]>(initialEntries);
  const [newEntry, setNewEntry] = useState({
    modeOfPayment: "",
    noOfTransactions: "",
  });

  const handleAddEntry = () => {
    if (!newEntry.modeOfPayment || !newEntry.noOfTransactions) {
      return;
    }

    const transactions = parseInt(newEntry.noOfTransactions);
    const platformFeeRate = PLATFORM_FEE_RATES[newEntry.modeOfPayment] || 0;
    const platformFee = platformFeeRate * transactions;

    const entry: FeeEntry = {
      id: Date.now(),
      modeOfPayment: newEntry.modeOfPayment,
      noOfTransactions: transactions,
      platformFee: platformFee,
      totalAmount: platformFee,
    };

    setFeeEntries([...feeEntries, entry]);
    setNewEntry({
      modeOfPayment: "",
      noOfTransactions: "",
    });
  };

  const handleRemoveEntry = (id: number) => {
    setFeeEntries(feeEntries.filter((e) => e.id !== id));
  };

  const totalSum = feeEntries.reduce((sum, e) => sum + e.totalAmount, 0);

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
        <h2 className="font-display font-bold text-2xl text-foreground mb-6">
          Fee & Charges
        </h2>

        <div className="p-4 bg-accent rounded-lg mb-6">
          <h3 className="font-semibold text-sm text-accent-foreground mb-2">Platform Fee Rates</h3>
          <div className="flex flex-wrap gap-4 text-sm">
            <span className="px-3 py-1 bg-card rounded-md">Cash: 0%</span>
            <span className="px-3 py-1 bg-card rounded-md">Card: 2.5%</span>
            <span className="px-3 py-1 bg-card rounded-md">UPI: 0.5%</span>
            <span className="px-3 py-1 bg-card rounded-md">Net Banking: 1.5%</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 p-4 bg-muted rounded-lg">
          <div>
            <Label className="text-sm font-medium mb-2 block">Mode of Payment</Label>
            <Select
              value={newEntry.modeOfPayment}
              onValueChange={(value) =>
                setNewEntry({ ...newEntry, modeOfPayment: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select payment mode" />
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
            <Label className="text-sm font-medium mb-2 block">No. of Transactions</Label>
            <Input
              type="number"
              placeholder="Enter count"
              value={newEntry.noOfTransactions}
              onChange={(e) =>
                setNewEntry({ ...newEntry, noOfTransactions: e.target.value })
              }
            />
          </div>
          <div className="flex items-end">
            <Button onClick={handleAddEntry} className="w-full">
              <Plus className="w-4 h-4 mr-2" />
              Add Entry
            </Button>
          </div>
        </div>

        <div className="rounded-lg border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="table-header">
                <TableHead className="font-semibold">Mode of Payment</TableHead>
                <TableHead className="font-semibold text-right">No. of Transactions</TableHead>
                <TableHead className="font-semibold text-right">Platform Fee (₹)</TableHead>
                <TableHead className="font-semibold text-right">Total Amount (₹)</TableHead>
                <TableHead className="font-semibold text-center">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {feeEntries.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    No fee entries yet. Add an entry above.
                  </TableCell>
                </TableRow>
              ) : (
                feeEntries.map((entry) => (
                  <TableRow key={entry.id} className="table-row-interactive">
                    <TableCell className="font-medium">{entry.modeOfPayment}</TableCell>
                    <TableCell className="text-right">{entry.noOfTransactions}</TableCell>
                    <TableCell className="text-right">₹{entry.platformFee.toFixed(2)}</TableCell>
                    <TableCell className="text-right font-semibold text-primary">
                      ₹{entry.totalAmount.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveEntry(entry.id)}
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

        {feeEntries.length > 0 && (
          <div className="mt-6 p-4 bg-primary/10 rounded-lg flex justify-between items-center">
            <span className="font-display font-semibold text-lg">
              Total Platform Fee to be Paid
            </span>
            <span className="font-display font-bold text-2xl text-primary">
              ₹{totalSum.toFixed(2)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default FeeCharges;
