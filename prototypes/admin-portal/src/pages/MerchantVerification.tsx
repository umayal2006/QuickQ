import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { AdminLayout } from "@/components/AdminLayout";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { MerchantVerification as MerchantVerificationType, merchantVerifications } from "@/data/mockData";
import { 
  Store, 
  User, 
  Phone, 
  MapPin, 
  FileText, 
  CreditCard, 
  Camera,
  Eye,
  ShieldCheck,
  ChevronLeft,
  Building,
  Landmark
} from "lucide-react";
import { toast } from "sonner";

interface DocumentCheckItem {
  id: string;
  label: string;
  icon: typeof FileText;
  checked: boolean;
}

const MerchantVerificationPage = () => {
  const { shopId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get merchant from state or find from mock data
  const merchant: MerchantVerificationType = location.state?.merchant || 
    merchantVerifications.find(m => m.shopId === shopId) ||
    merchantVerifications[0];

  const [businessDocs, setBusinessDocs] = useState<DocumentCheckItem[]>([
    { id: "gst", label: "GST Certificate", icon: FileText, checked: merchant.documents.gstCertificate },
    { id: "fssai", label: "FSSAI License", icon: FileText, checked: merchant.documents.fssaiLicense },
    { id: "trade", label: "Trade License", icon: FileText, checked: merchant.documents.tradeLicense },
    { id: "aadhaar", label: "Aadhaar Card", icon: CreditCard, checked: merchant.documents.aadhaarCard },
  ]);

  const [bankingDocs, setBankingDocs] = useState<DocumentCheckItem[]>([
    { id: "pan", label: "PAN Card", icon: CreditCard, checked: merchant.documents.panCard },
    { id: "passbook", label: "Bank Passbook Front Page", icon: Landmark, checked: merchant.documents.bankPassbook },
  ]);

  const [verificationDocs, setVerificationDocs] = useState<DocumentCheckItem[]>([
    { id: "products", label: "Product List", icon: FileText, checked: merchant.documents.productList },
    { id: "rack", label: "Rack Photos", icon: Camera, checked: merchant.documents.rackPhotos },
    { id: "inside", label: "Inside Store Photo", icon: Camera, checked: merchant.documents.insideStorePhoto },
    { id: "front", label: "Front Shop Photo", icon: Camera, checked: merchant.documents.frontShopPhoto },
  ]);

  const handleToggleDoc = (
    docs: DocumentCheckItem[], 
    setDocs: React.Dispatch<React.SetStateAction<DocumentCheckItem[]>>,
    id: string
  ) => {
    setDocs(prev => prev.map(d => d.id === id ? { ...d, checked: !d.checked } : d));
  };

  const handleViewDocument = (docName: string) => {
    toast.info(`Viewing ${docName}`, {
      description: "Document preview would open here",
    });
  };

  const allChecked = [...businessDocs, ...bankingDocs, ...verificationDocs].every(d => d.checked);

  const handleFinalVerification = () => {
    if (allChecked) {
      toast.success("Merchant Verified Successfully!", {
        description: `${merchant.shopName} has been marked as verified.`,
      });
      navigate("/verification");
    } else {
      toast.error("Please verify all documents before final verification");
    }
  };

  const DocumentSection = ({ 
    title, 
    docs, 
    setDocs,
    icon: Icon 
  }: { 
    title: string; 
    docs: DocumentCheckItem[]; 
    setDocs: React.Dispatch<React.SetStateAction<DocumentCheckItem[]>>;
    icon: typeof FileText;
  }) => (
    <div className="admin-card">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="w-4 h-4 text-primary" />
        </div>
        <h3 className="font-semibold text-foreground">{title}</h3>
      </div>
      <div className="space-y-3">
        {docs.map((doc) => (
          <div 
            key={doc.id} 
            className="flex items-center justify-between py-3 px-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <doc.icon className="w-5 h-5 text-muted-foreground" />
              <span className="font-medium text-foreground">{doc.label}</span>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                size="sm" 
                variant="ghost"
                onClick={() => handleViewDocument(doc.label)}
                className="gap-2 text-muted-foreground hover:text-foreground"
              >
                <Eye className="w-4 h-4" />
                View
              </Button>
              <Checkbox 
                checked={doc.checked}
                onCheckedChange={() => handleToggleDoc(docs, setDocs, doc.id)}
                className="data-[state=checked]:bg-accent data-[state=checked]:border-accent"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <AdminLayout title="Merchant Verification" showBackButton>
      <div className="space-y-6">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          onClick={() => navigate("/verification")}
          className="gap-2 -ml-2"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Verification Portal
        </Button>

        {/* Store Details */}
        <div className="admin-card">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
              <Store className="w-6 h-6 text-accent-foreground" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">{merchant.shopName}</h2>
              <p className="text-sm text-muted-foreground font-mono">{merchant.shopId}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/30">
              <User className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Owner Name</p>
                <p className="font-medium text-foreground">{merchant.ownerName}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/30">
              <Phone className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Phone Number</p>
                <p className="font-medium text-foreground">{merchant.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/30">
              <MapPin className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Address</p>
                <p className="font-medium text-foreground text-sm">{merchant.address}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Document Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <DocumentSection 
            title="Business & Legal Documents" 
            docs={businessDocs} 
            setDocs={setBusinessDocs}
            icon={FileText} 
          />
          <DocumentSection 
            title="Banking Details" 
            docs={bankingDocs} 
            setDocs={setBankingDocs}
            icon={Building} 
          />
        </div>

        {/* Banking Info */}
        <div className="admin-card">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-info/10 flex items-center justify-center">
              <Landmark className="w-4 h-4 text-info" />
            </div>
            <h3 className="font-semibold text-foreground">Bank Account Information</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-muted/30">
              <p className="text-xs text-muted-foreground uppercase font-medium">IFSC Code</p>
              <p className="font-mono font-medium text-foreground">{merchant.documents.ifscCode}</p>
            </div>
            <div className="p-4 rounded-lg bg-muted/30">
              <p className="text-xs text-muted-foreground uppercase font-medium">Account Number</p>
              <p className="font-mono font-medium text-foreground">{merchant.documents.accountNumber}</p>
            </div>
          </div>
        </div>

        <DocumentSection 
          title="Verification Details" 
          docs={verificationDocs} 
          setDocs={setVerificationDocs}
          icon={Camera} 
        />

        {/* Final Verification */}
        <div className={`admin-card ${allChecked ? "bg-success/5 border-success/20" : "bg-warning/5 border-warning/20"}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${allChecked ? "bg-success" : "bg-warning"}`}>
                <ShieldCheck className={`w-6 h-6 ${allChecked ? "text-success-foreground" : "text-warning-foreground"}`} />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Final Verification</h3>
                <p className="text-sm text-muted-foreground">
                  {allChecked 
                    ? "All documents verified. Ready for final approval."
                    : "Please verify all documents before final verification."
                  }
                </p>
              </div>
            </div>
            <Button 
              onClick={handleFinalVerification}
              disabled={!allChecked}
              className="gap-2"
              size="lg"
            >
              <ShieldCheck className="w-5 h-5" />
              Mark as Verified
            </Button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default MerchantVerificationPage;
