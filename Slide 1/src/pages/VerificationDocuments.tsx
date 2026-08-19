import { Link, useParams, useNavigate } from "react-router-dom";
import { AdminLayout } from "@/components/AdminLayout";
import { Button } from "@/components/ui/button";
import {
  Store,
  User,
  Phone,
  MapPin,
  ChevronLeft,
  FileText,
  Building2,
  Eye,
  Check,
  Camera,
  ShieldCheck,
} from "lucide-react";
import { toast } from "@/components/ui/use-toast";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

const VerificationDocuments = () => {
  const { shopId } = useParams<{ shopId: string }>();
  const navigate = useNavigate();
  const [detail, setDetail] = useState<any | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!shopId) {
      return;
    }
    api
      .verificationDetail(shopId)
      .then((data) => {
        setDetail(data);
        setLoaded(true);
      })
      .catch(() => {
        setDetail(null);
        setLoaded(true);
      });
  }, [shopId]);

  useEffect(() => {
    if (loaded && shopId && !detail) {
      navigate("/admin/verification", { replace: true });
    }
  }, [shopId, detail, loaded, navigate]);

  if (!detail) {
    return null;
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <Link
          to="/admin/verification"
          className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Verification Portal
        </Link>

        <div className="admin-card rounded-xl p-6">
          <div className="flex flex-wrap items-start gap-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Store className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">{detail.shopName}</h3>
                <p className="text-sm text-muted-foreground">{detail.shopId}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-4">
              <div>
                <p className="text-xs text-muted-foreground flex items-center gap-1.5 mb-0.5">
                  <User className="w-3.5 h-3.5" />
                  Owner Name
                </p>
                <p className="text-sm font-semibold text-foreground">{detail.ownerName}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground flex items-center gap-1.5 mb-0.5">
                  <Phone className="w-3.5 h-3.5" />
                  Phone Number
                </p>
                <p className="text-sm font-semibold text-foreground">{detail.phoneNumber}</p>
              </div>
              <div className="min-w-0 max-w-md">
                <p className="text-xs text-muted-foreground flex items-center gap-1.5 mb-0.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  Address
                </p>
                <p className="text-sm font-semibold text-foreground">{detail.address}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="admin-card rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <FileText className="w-4 h-4 text-primary" />
              </div>
              <h4 className="font-semibold text-foreground">Business & Legal Documents</h4>
            </div>
            <ul className="space-y-3">
              {detail.businessDocuments.map((name) => (
                <li
                  key={name}
                  className="flex items-center justify-between py-2 border-b border-border last:border-0"
                >
                  <span className="text-sm font-medium text-foreground">{name}</span>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="gap-1.5 text-foreground h-8"
                      onClick={() =>
                        toast({
                          title: `Viewing ${name}`,
                          description: "Document preview would open here",
                        })
                      }
                    >
                      <Eye className="w-4 h-4" />
                      View
                    </Button>
                    <div className="w-6 h-6 rounded-full bg-success flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 text-primary-foreground" />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="admin-card rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <Building2 className="w-4 h-4 text-primary" />
              </div>
              <h4 className="font-semibold text-foreground">Banking Details</h4>
            </div>
            <ul className="space-y-3">
              {detail.bankingDocuments.map((name) => (
                <li
                  key={name}
                  className="flex items-center justify-between py-2 border-b border-border last:border-0"
                >
                  <span className="text-sm font-medium text-foreground">{name}</span>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="gap-1.5 text-foreground h-8"
                      onClick={() =>
                        toast({
                          title: `Viewing ${name}`,
                          description: "Document preview would open here",
                        })
                      }
                    >
                      <Eye className="w-4 h-4" />
                      View
                    </Button>
                    <div className="w-6 h-6 rounded-full bg-success flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 text-primary-foreground" />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="admin-card rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
              <Building2 className="w-4 h-4 text-primary" />
            </div>
            <h4 className="font-semibold text-foreground">Bank Account Information</h4>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <p className="text-xs text-muted-foreground mb-1">IFSC CODE</p>
              <p className="text-sm font-semibold text-foreground">{detail.ifscCode}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">ACCOUNT NUMBER</p>
              <p className="text-sm font-semibold text-foreground">{detail.accountNumber}</p>
            </div>
          </div>
        </div>

        <div className="admin-card rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
              <Camera className="w-4 h-4 text-primary" />
            </div>
            <h4 className="font-semibold text-foreground">Verification Details</h4>
          </div>
          <ul className="space-y-3">
            {detail.verificationDetails.map((item) => (
              <li
                key={item.name}
                className="flex items-center justify-between py-2 border-b border-border last:border-0"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                    {item.icon === "file" ? (
                      <FileText className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <Camera className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>
                  <span className="text-sm font-medium text-foreground">{item.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="gap-1.5 text-foreground h-8"
                    onClick={() =>
                      toast({
                        title: `Viewing ${item.name}`,
                        description: "Document preview would open here",
                      })
                    }
                  >
                    <Eye className="w-4 h-4" />
                    View
                  </Button>
                  <div className="w-6 h-6 rounded-full bg-success flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-primary-foreground" />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl bg-primary/10 border border-primary/20 px-6 py-5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Final Verification</h4>
              <p className="text-sm text-muted-foreground mt-0.5">
                All documents verified. Ready for final approval.
              </p>
            </div>
          </div>
          <Button
            className="gap-2 bg-primary hover:bg-primary/90 shrink-0"
            onClick={async () => {
              if (!shopId) return;
              await api.markVerified(shopId);
              toast({
                title: "Merchant verified",
                description: `${detail.shopName} is now marked as verified.`,
              });
            }}
          >
            <ShieldCheck className="w-4 h-4" />
            Mark as Verified
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
};

export default VerificationDocuments;
