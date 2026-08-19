import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AdminLayout } from "@/components/AdminLayout";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Store, Eye, Check, Circle, X } from "lucide-react";
import { api } from "@/lib/api";

const Verification = () => {
  const navigate = useNavigate();
  const [merchantVerifications, setMerchantVerifications] = useState<
    { id: number; shopId: string; shopName: string; billingCounters: number; isVerified: boolean }[]
  >([]);

  useEffect(() => {
    api.verifications().then(setMerchantVerifications);
  }, []);

  const verifiedCount = merchantVerifications.filter((m) => m.isVerified).length;
  const pendingVerificationsCount = merchantVerifications.filter((m) => !m.isVerified).length;
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Verification Portal</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Verify merchant documents and onboarding details
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 bg-success/15 text-success text-sm font-medium">
              <Check className="w-4 h-4" />
              {verifiedCount} Verified
            </span>
            <span className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 bg-warning/20 text-warning-foreground text-sm font-medium">
              <X className="w-4 h-4" />
              {pendingVerificationsCount} Pending
            </span>
          </div>
        </div>

        <div className="admin-card border border-border rounded-xl overflow-hidden p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead>S. NO</TableHead>
                <TableHead>SHOP ID</TableHead>
                <TableHead>SHOP NAME</TableHead>
                <TableHead className="text-center">
                  NUMBER OF BILLING COUNTERS
                </TableHead>
                <TableHead className="text-center">
                  VIEW DOCUMENTS
                </TableHead>
                <TableHead className="text-right">
                  VERIFIED
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {merchantVerifications.map((row) => (
                <TableRow key={row.id} className="border-border">
                  <TableCell className="font-medium text-foreground">{row.id}</TableCell>
                  <TableCell>
                    <span className="inline-flex rounded-full px-2.5 py-0.5 bg-muted text-foreground text-sm font-medium">
                      {row.shopId}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                        <Store className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <span className="text-foreground">{row.shopName}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-center text-foreground">
                    {row.billingCounters}
                  </TableCell>
                  <TableCell className="text-center">
                    <Button
                      variant="secondary"
                      size="sm"
                      className="rounded-lg gap-2 bg-muted hover:bg-muted/80 text-foreground"
                      onClick={() => navigate(`/admin/verification/documents/${row.shopId}`)}
                    >
                      <Eye className="w-4 h-4" />
                      View Documents
                    </Button>
                  </TableCell>
                  <TableCell className="text-right">
                    {row.isVerified ? (
                      <div className="flex items-center justify-end gap-2">
                        <Check className="w-4 h-4 text-success" />
                        <span className="inline-flex rounded-full px-2.5 py-0.5 bg-success/15 text-success text-sm font-medium">
                          Verified
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-end gap-2">
                        <Circle className="w-4 h-4 text-muted-foreground" />
                        <span className="inline-flex rounded-full px-2.5 py-0.5 bg-warning/20 text-warning-foreground text-sm font-medium">
                          Pending
                        </span>
                      </div>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Verification;
