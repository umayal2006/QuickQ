import { useEffect, useState } from "react";
import { ArrowLeft, Calendar, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { api } from "@/lib/api";

interface SubscriptionProps {
  onBack: () => void;
}

const Subscription = ({ onBack }: SubscriptionProps) => {
  const [monthlyCounters, setMonthlyCounters] = useState("3");
  const [yearlyCounters, setYearlyCounters] = useState("5");

  const [monthlyAmount, setMonthlyAmount] = useState(0);
  const [yearlyAmount, setYearlyAmount] = useState(0);

  useEffect(() => {
    const monthly = parseInt(monthlyCounters, 10);
    if (monthly > 0) {
      api.subscriptionQuote("monthly", monthly, "hub").then((q) => setMonthlyAmount(q.amount));
    } else {
      setMonthlyAmount(0);
    }
  }, [monthlyCounters]);

  useEffect(() => {
    const yearly = parseInt(yearlyCounters, 10);
    if (yearly > 0) {
      api.subscriptionQuote("yearly", yearly, "hub").then((q) => setYearlyAmount(q.amount));
    } else {
      setYearlyAmount(0);
    }
  }, [yearlyCounters]);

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
          Subscription Plans
        </h2>

        <Tabs defaultValue="monthly" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="monthly" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Monthly Plan
            </TabsTrigger>
            <TabsTrigger value="yearly" className="flex items-center gap-2">
              <CreditCard className="w-4 h-4" />
              Yearly Plan
            </TabsTrigger>
          </TabsList>

          <TabsContent value="monthly" className="animate-fade-in">
            <div className="p-6 bg-accent rounded-xl border-2 border-primary/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary rounded-lg">
                  <Calendar className="w-5 h-5 text-primary-foreground" />
                </div>
                <h3 className="font-bold text-xl">Monthly Plan</h3>
              </div>

              <p className="text-muted-foreground mb-6 p-4 bg-card rounded-lg border">
                The fee is collected only based on the number of billing counters as per verification approval.
              </p>

              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-medium">Rate:</span>
                  <span className="px-3 py-1 bg-primary/10 text-primary font-semibold rounded-full text-sm">
                    ₹100 per billing counter
                  </span>
                </div>
              </div>

              <div className="mb-6">
                <Label className="text-sm font-medium mb-2 block">
                  Number of Billing Counters
                </Label>
                <Input
                  type="number"
                  placeholder="Enter number of counters"
                  value={monthlyCounters}
                  onChange={(e) => setMonthlyCounters(e.target.value)}
                  className="max-w-xs"
                />
              </div>

              {monthlyCounters && (
                <div className="p-4 bg-primary/10 rounded-lg flex justify-between items-center">
                  <div>
                    <span className="text-sm text-muted-foreground">
                      {monthlyCounters} counters × ₹100
                    </span>
                    <p className="font-semibold text-lg">
                      Monthly Amount to be Paid
                    </p>
                  </div>
                  <span className="font-bold text-3xl text-primary">
                    ₹{monthlyAmount.toLocaleString()}
                  </span>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="yearly" className="animate-fade-in">
            <div className="p-6 bg-accent rounded-xl border-2 border-success/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-success rounded-lg">
                  <CreditCard className="w-5 h-5 text-success-foreground" />
                </div>
                <h3 className="font-bold text-xl">Yearly Plan</h3>
                <span className="px-2 py-1 bg-success/20 text-success text-xs font-semibold rounded-full">
                  Save 10%
                </span>
              </div>

              <p className="text-muted-foreground mb-6 p-4 bg-card rounded-lg border">
                The fee is collected only based on the number of billing counters as per verification approval.
              </p>

              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-medium">Rate:</span>
                  <span className="px-3 py-1 bg-success/10 text-success font-semibold rounded-full text-sm">
                    ₹90 per billing counter × 12 months
                  </span>
                </div>
              </div>

              <div className="mb-6">
                <Label className="text-sm font-medium mb-2 block">
                  Number of Billing Counters
                </Label>
                <Input
                  type="number"
                  placeholder="Enter number of counters"
                  value={yearlyCounters}
                  onChange={(e) => setYearlyCounters(e.target.value)}
                  className="max-w-xs"
                />
              </div>

              {yearlyCounters && (
                <div className="p-4 bg-success/10 rounded-lg flex justify-between items-center">
                  <div>
                    <span className="text-sm text-muted-foreground">
                      {yearlyCounters} counters × ₹90 × 12 months
                    </span>
                    <p className="font-semibold text-lg">
                      Yearly Amount to be Paid
                    </p>
                  </div>
                  <span className="font-bold text-3xl text-success">
                    ₹{yearlyAmount.toLocaleString()}
                  </span>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Subscription;
