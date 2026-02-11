import { useState } from "react";
import { AdminLayout } from "@/components/AdminLayout";
import { DataTable } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { merchantVerifications, MerchantVerification } from "@/data/mockData";
import { Eye, Store, ShieldCheck, ShieldX } from "lucide-react";
import { useNavigate } from "react-router-dom";

const VerificationPortal = () => {
  const navigate = useNavigate();
  const [verifications, setVerifications] = useState(merchantVerifications);

  const handleToggleVerified = (id: number) => {
    setVerifications(prev => 
      prev.map(m => 
        m.id === id ? { ...m, isVerified: !m.isVerified } : m
      )
    );
  };

  const handleViewDocuments = (merchant: MerchantVerification) => {
    navigate(`/verification/${merchant.shopId}`, { state: { merchant } });
  };

  const pendingCount = verifications.filter(m => !m.isVerified).length;
  const verifiedCount = verifications.filter(m => m.isVerified).length;

  const columns = [
    {
      key: "id",
      header: "S. No",
      render: (_: MerchantVerification, index: number) => index + 1,
    },
    {
      key: "shopId",
      header: "Shop ID",
      render: (item: MerchantVerification) => (
        <span className="font-mono text-sm bg-muted px-2 py-1 rounded">{item.shopId}</span>
      ),
    },
    {
      key: "shopName",
      header: "Shop Name",
      render: (item: MerchantVerification) => (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Store className="w-4 h-4 text-primary" />
          </div>
          <span className="font-medium">{item.shopName}</span>
        </div>
      ),
    },
    {
      key: "billingCounters",
      header: "Number of Billing Counters",
      render: (item: MerchantVerification) => (
        <span className="font-semibold">{item.billingCounters}</span>
      ),
    },
    {
      key: "viewDocuments",
      header: "View Documents",
      render: (item: MerchantVerification) => (
        <Button 
          size="sm" 
          variant="outline"
          onClick={() => handleViewDocuments(item)}
          className="gap-2"
        >
          <Eye className="w-4 h-4" />
          View Documents
        </Button>
      ),
    },
    {
      key: "verified",
      header: "Verified",
      render: (item: MerchantVerification) => (
        <div className="flex items-center gap-3">
          <Checkbox 
            checked={item.isVerified}
            onCheckedChange={() => handleToggleVerified(item.id)}
            className="data-[state=checked]:bg-accent data-[state=checked]:border-accent"
          />
          {item.isVerified ? (
            <span className="badge-success flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              Verified
            </span>
          ) : (
            <span className="badge-warning flex items-center gap-1">
              <ShieldX className="w-3 h-3" />
              Pending
            </span>
          )}
        </div>
      ),
    },
  ];

  return (
    <AdminLayout title="Verification Portal">
      <div className="space-y-6">
        {/* Header */}
        <div className="module-header">
          <div>
            <h1 className="module-title">Verification Portal</h1>
            <p className="text-muted-foreground">Verify merchant documents and onboarding details</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-success/10">
              <ShieldCheck className="w-5 h-5 text-success" />
              <span className="font-semibold text-success">{verifiedCount} Verified</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-warning/10">
              <ShieldX className="w-5 h-5 text-warning" />
              <span className="font-semibold text-warning">{pendingCount} Pending</span>
            </div>
          </div>
        </div>

        {/* Verification Table */}
        <DataTable 
          data={verifications} 
          columns={columns}
          emptyMessage="No merchants to verify"
        />
      </div>
    </AdminLayout>
  );
};

export default VerificationPortal;
