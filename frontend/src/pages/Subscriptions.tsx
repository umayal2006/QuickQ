import { useEffect, useState } from "react";
import { AdminLayout } from "@/components/AdminLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Users, Store, Receipt, User, Calendar } from "lucide-react";
import { api } from "@/lib/api";

const Subscriptions = () => {
  const [subscriptionCustomerTotal, setSubscriptionCustomerTotal] = useState(0);
  const [subscriptionMerchantTotal, setSubscriptionMerchantTotal] = useState(0);
  const [subscriptionGrandTotal, setSubscriptionGrandTotal] = useState(0);
  const [customerSubscriptionFee, setCustomerSubscriptionFee] = useState(299);
  const [merchantSubscriptionFee, setMerchantSubscriptionFee] = useState(999);
  const [customerSubscribers, setCustomerSubscribers] = useState<
    { id: number; customerName: string; transactionId: string; subscribedDate: string; expiresOn: string }[]
  >([]);
  const [merchantSubscribers, setMerchantSubscribers] = useState<
    { id: number; shopName: string; transactionId: string; subscribedDate: string; expiresOn: string }[]
  >([]);

  useEffect(() => {
    api.subscriptions().then((data) => {
      setSubscriptionCustomerTotal(data.customerTotal);
      setSubscriptionMerchantTotal(data.merchantTotal);
      setSubscriptionGrandTotal(data.grandTotal);
      setCustomerSubscriptionFee(data.customerSubscriptionFee);
      setMerchantSubscriptionFee(data.merchantSubscriptionFee);
      setCustomerSubscribers(
        data.customerSubscribers.map((row: any) => ({
          id: row.id,
          customerName: row.name,
          transactionId: row.transactionId,
          subscribedDate: row.subscribedDate,
          expiresOn: row.expiresOn,
        }))
      );
      setMerchantSubscribers(
        data.merchantSubscribers.map((row: any) => ({
          id: row.id,
          shopName: row.name,
          transactionId: row.transactionId,
          subscribedDate: row.subscribedDate,
          expiresOn: row.expiresOn,
        }))
      );
    });
  }, []);
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="admin-card relative">
            <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground">Customer Subscriptions</p>
            <p className="text-2xl font-bold text-foreground mt-1">
              ₹{subscriptionCustomerTotal.toLocaleString()}
            </p>
          </div>
          <div className="admin-card relative">
            <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Store className="w-5 h-5 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground">Merchant Subscriptions</p>
            <p className="text-2xl font-bold text-foreground mt-1">
              ₹{subscriptionMerchantTotal.toLocaleString()}
            </p>
          </div>
          <div className="admin-card relative bg-primary/10 border-primary/20">
            <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <Receipt className="w-5 h-5 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground">Grand Total</p>
            <p className="text-2xl font-bold text-foreground mt-1">
              ₹{subscriptionGrandTotal.toLocaleString()}
            </p>
          </div>
        </div>

        <Tabs defaultValue="customer" className="space-y-4">
          <TabsList className="bg-muted p-1 rounded-lg gap-1">
            <TabsTrigger value="customer" className="gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">
              <Users className="w-4 h-4" />
              Customer Subscription
            </TabsTrigger>
            <TabsTrigger value="merchant" className="gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">
              <Store className="w-4 h-4" />
              Merchant Subscription
            </TabsTrigger>
          </TabsList>

          <TabsContent value="customer" className="space-y-4">
            <div className="admin-card border border-border rounded-xl overflow-hidden p-0">
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead>S. NO</TableHead>
                    <TableHead>CUSTOMER NAME</TableHead>
                    <TableHead>TRANSACTION ID</TableHead>
                    <TableHead>SUBSCRIBED DATE</TableHead>
                    <TableHead>EXPIRES ON</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customerSubscribers.map((row) => (
                    <TableRow key={row.id} className="border-border">
                      <TableCell className="font-medium text-foreground">{row.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-info/15 flex items-center justify-center">
                            <User className="w-4 h-4 text-info" />
                          </div>
                          <span className="text-foreground">{row.customerName}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="inline-flex rounded-full px-2.5 py-0.5 bg-muted text-foreground text-sm font-medium">
                          {row.transactionId}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <span className="text-foreground">{row.subscribedDate}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="inline-flex rounded-md px-2 py-0.5 bg-warning/20 text-warning-foreground text-sm font-medium">
                          {row.expiresOn}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border bg-muted/30 px-4 py-4">
              <div>
                <p className="text-sm text-muted-foreground">
                  Total Number of Subscribers x Subscription Fee
                </p>
                <p className="text-base font-medium text-foreground mt-0.5">
                  {customerSubscribers.length} x ₹{customerSubscriptionFee.toLocaleString()} =
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">TOTAL PAID AMOUNT</p>
                <p className="text-2xl font-bold text-info mt-0.5">
                  ₹{subscriptionCustomerTotal.toLocaleString()}
                </p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="merchant" className="space-y-4">
            <div className="admin-card border border-border rounded-xl overflow-hidden p-0">
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead>S. NO</TableHead>
                    <TableHead>SHOP NAME</TableHead>
                    <TableHead>TRANSACTION ID</TableHead>
                    <TableHead>SUBSCRIBED DATE</TableHead>
                    <TableHead>EXPIRES ON</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {merchantSubscribers.map((row) => (
                    <TableRow key={row.id} className="border-border">
                      <TableCell className="font-medium text-foreground">{row.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Store className="w-4 h-4 text-primary" />
                          </div>
                          <span className="text-foreground">{row.shopName}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="inline-flex rounded-full px-2.5 py-0.5 bg-muted text-foreground text-sm font-medium">
                          {row.transactionId}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <span className="text-foreground">{row.subscribedDate}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="inline-flex rounded-md px-2 py-0.5 bg-warning/20 text-warning-foreground text-sm font-medium">
                          {row.expiresOn}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border bg-muted/30 px-4 py-4">
              <div>
                <p className="text-sm text-muted-foreground">
                  Total Number of Subscribers x Subscription Fee
                </p>
                <p className="text-base font-medium text-foreground mt-0.5">
                  {merchantSubscribers.length} x ₹{merchantSubscriptionFee.toLocaleString()} =
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">TOTAL PAID AMOUNT</p>
                <p className="text-2xl font-bold text-info mt-0.5">
                  ₹{subscriptionMerchantTotal.toLocaleString()}
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
};

export default Subscriptions;
