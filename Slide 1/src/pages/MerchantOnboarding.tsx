import * as React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FormInput } from "@/components/FormInput";
import { FormTextarea } from "@/components/FormTextarea";
import { PhoneInput } from "@/components/PhoneInput";
import { UploadCard } from "@/components/UploadCard";
import { Stepper } from "@/components/Stepper";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ArrowRight, ArrowLeft, CheckCircle, Loader2, Calendar } from "lucide-react";
import { api } from "@/lib/api";
import { toast } from "sonner";

const steps = [
  { id: 1, title: "Store Details", description: "Basic information" },
  { id: 2, title: "Legal Documents", description: "Business verification" },
  { id: 3, title: "Banking Details", description: "Payment setup" },
  { id: 4, title: "Subscription Plans", description: "Choose your plan" },
  { id: 5, title: "Verification", description: "Final review" },
];

const MONTHLY_RATE_PER_COUNTER = 100;
const YEARLY_RATE_PER_COUNTER = 1000;

const MerchantOnboarding: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = React.useState(1);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isComplete, setIsComplete] = React.useState(false);

  // Step 1: Store Details
  const [storeDetails, setStoreDetails] = React.useState({
    storeName: "",
    ownerName: "",
    phone: "",
    countryCode: "+91",
    address: "",
  });

  // Step 2: Legal Documents
  const [legalDocs, setLegalDocs] = React.useState<{
    gst: File | null;
    fssai: File | null;
    trade: File | null;
    aadhaar: File | null;
  }>({
    gst: null,
    fssai: null,
    trade: null,
    aadhaar: null,
  });

  // Step 3: Banking Details
  const [bankingDetails, setBankingDetails] = React.useState({
    pan: null as File | null,
    passbook: null as File | null,
    ifsc: "",
    accountNumber: "",
  });

  // Step 4: Subscription Plans
  const [subscriptionPlan, setSubscriptionPlan] = React.useState<"monthly" | "yearly">("monthly");
  const [billingCounters, setBillingCounters] = React.useState(3);

  // Step 5: Verification Photos
  const [verificationPhotos, setVerificationPhotos] = React.useState<{
    storefront: File | null;
    inside: File | null;
    racks: File | null;
    productList: File | null;
  }>({
    storefront: null,
    inside: null,
    racks: null,
    productList: null,
  });

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const ratePerCounter = subscriptionPlan === "monthly" ? MONTHLY_RATE_PER_COUNTER : YEARLY_RATE_PER_COUNTER;
  const subscriptionAmount = billingCounters * ratePerCounter;

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleVerify = async () => {
    setIsSubmitting(true);
    try {
      await api.submitOnboarding({
        storeName: storeDetails.storeName,
        ownerName: storeDetails.ownerName,
        phone: storeDetails.phone,
        countryCode: storeDetails.countryCode,
        address: storeDetails.address,
        ifsc: bankingDetails.ifsc,
        accountNumber: bankingDetails.accountNumber,
        subscriptionPlan,
        billingCounters,
        gstDocument: legalDocs.gst?.name ?? null,
        fssaiDocument: legalDocs.fssai?.name ?? null,
        tradeDocument: legalDocs.trade?.name ?? null,
        aadhaarDocument: legalDocs.aadhaar?.name ?? null,
        panDocument: bankingDetails.pan?.name ?? null,
        passbookDocument: bankingDetails.passbook?.name ?? null,
        storefrontPhoto: verificationPhotos.storefront?.name ?? null,
        insidePhoto: verificationPhotos.inside?.name ?? null,
        racksPhoto: verificationPhotos.racks?.name ?? null,
        productListDocument: verificationPhotos.productList?.name ?? null,
      });
      setIsComplete(true);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not submit verification");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isComplete) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center animate-scale-in">
          <div className="bg-card rounded-2xl shadow-card p-8">
            <div className="flex justify-center mb-6">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-success/20">
                <CheckCircle className="h-10 w-10 text-success" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-3">
              Verification Submitted!
            </h1>
            <p className="text-muted-foreground mb-8">
              Your merchant application has been submitted successfully. We'll review your documents and get back to you within 24-48 hours.
            </p>
            <Button onClick={() => navigate("/")} className="w-full" size="lg">
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <Link to="/" className="text-2xl font-bold text-primary">
              QuickQ
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-12 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Stepper */}
          <div className="mb-10">
            <Stepper steps={steps} currentStep={currentStep} />
          </div>

          <div className="bg-card rounded-2xl shadow-card p-6 md:p-8 animate-slide-up">
            {/* Step 1: Store Details */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Store Details</h2>
                  <p className="text-muted-foreground">Tell us about your store</p>
                </div>

                <FormInput
                  label="Store Name"
                  placeholder="Enter your store name"
                  value={storeDetails.storeName}
                  onChange={(e) => setStoreDetails(prev => ({ ...prev, storeName: e.target.value }))}
                />

                <FormInput
                  label="Owner Name"
                  placeholder="Enter owner's full name"
                  value={storeDetails.ownerName}
                  onChange={(e) => setStoreDetails(prev => ({ ...prev, ownerName: e.target.value }))}
                />

                <PhoneInput
                  label="Phone Number"
                  placeholder="Enter phone number"
                  value={storeDetails.phone}
                  countryCode={storeDetails.countryCode}
                  onChange={(value) => setStoreDetails(prev => ({ ...prev, phone: value }))}
                  onCountryCodeChange={(code) => setStoreDetails(prev => ({ ...prev, countryCode: code }))}
                />

                <FormTextarea
                  label="Store Address"
                  placeholder="Enter complete store address"
                  value={storeDetails.address}
                  onChange={(e) => setStoreDetails(prev => ({ ...prev, address: e.target.value }))}
                />
              </div>
            )}

            {/* Step 2: Legal Documents */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Business Legal Documents</h2>
                  <p className="text-muted-foreground">Upload your business verification documents</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <UploadCard
                    label="GST Registration Certificate"
                    description="PDF or Image (max 5MB)"
                    file={legalDocs.gst}
                    onFileChange={(file) => setLegalDocs(prev => ({ ...prev, gst: file }))}
                  />

                  <UploadCard
                    label="FSSAI License"
                    description="PDF or Image (max 5MB)"
                    file={legalDocs.fssai}
                    onFileChange={(file) => setLegalDocs(prev => ({ ...prev, fssai: file }))}
                  />

                  <UploadCard
                    label="Trade License"
                    description="PDF or Image (max 5MB)"
                    file={legalDocs.trade}
                    onFileChange={(file) => setLegalDocs(prev => ({ ...prev, trade: file }))}
                  />

                  <UploadCard
                    label="Aadhaar Card"
                    description="PDF or Image (max 5MB)"
                    file={legalDocs.aadhaar}
                    onFileChange={(file) => setLegalDocs(prev => ({ ...prev, aadhaar: file }))}
                  />
                </div>
              </div>
            )}

            {/* Step 3: Banking Details */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Banking Details</h2>
                  <p className="text-muted-foreground">Add your payment information</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <UploadCard
                    label="PAN Card"
                    description="PDF or Image (max 5MB)"
                    file={bankingDetails.pan}
                    onFileChange={(file) => setBankingDetails(prev => ({ ...prev, pan: file }))}
                  />

                  <UploadCard
                    label="Bank Passbook / Cancelled Cheque"
                    description="PDF or Image (max 5MB)"
                    file={bankingDetails.passbook}
                    onFileChange={(file) => setBankingDetails(prev => ({ ...prev, passbook: file }))}
                  />
                </div>

                <FormInput
                  label="IFSC Code"
                  placeholder="Enter IFSC code"
                  value={bankingDetails.ifsc}
                  onChange={(e) => setBankingDetails(prev => ({ ...prev, ifsc: e.target.value.toUpperCase() }))}
                />

                <FormInput
                  label="Bank Account Number"
                  placeholder="Enter account number"
                  value={bankingDetails.accountNumber}
                  onChange={(e) => setBankingDetails(prev => ({ ...prev, accountNumber: e.target.value }))}
                />
              </div>
            )}

            {/* Step 4: Subscription Plans */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Subscription Plans</h2>
                  <p className="text-muted-foreground">Choose your billing plan</p>
                </div>

                <Tabs
                  value={subscriptionPlan}
                  onValueChange={(v) => setSubscriptionPlan(v as "monthly" | "yearly")}
                  className="w-full"
                >
                  <TabsList className="grid w-full grid-cols-2 bg-muted p-1 rounded-lg h-12">
                    <TabsTrigger value="monthly" className="gap-2 data-[state=active]:bg-card data-[state=active]:shadow-sm">
                      <Calendar className="h-4 w-4" />
                      Monthly Plan
                    </TabsTrigger>
                    <TabsTrigger value="yearly" className="gap-2 data-[state=active]:bg-card data-[state=active]:shadow-sm">
                      <Calendar className="h-4 w-4" />
                      Yearly Plan
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="monthly" className="mt-6">
                    <div className="rounded-xl bg-primary/10 border border-primary/20 p-6 space-y-5">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-primary" />
                        <h3 className="font-semibold text-foreground">Monthly Plan</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        The fee is collected only based on the number of billing counters as per verification approval.
                      </p>
                      <div>
                        <span className="text-sm text-muted-foreground">Rate: </span>
                        <span className="inline-flex rounded-full px-3 py-1 bg-primary/20 text-primary text-sm font-medium">
                          ₹{MONTHLY_RATE_PER_COUNTER} per billing counter
                        </span>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Number of Billing Counters</label>
                        <input
                          type="number"
                          min={1}
                          max={99}
                          value={billingCounters}
                          onChange={(e) => setBillingCounters(Math.max(1, Math.min(99, parseInt(e.target.value, 10) || 1)))}
                          className="flex h-12 w-full rounded-lg border border-input bg-card px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                        />
                      </div>
                      <div className="flex items-center justify-between rounded-lg bg-primary/20 px-4 py-4 mt-4">
                        <div>
                          <p className="text-sm text-foreground">
                            {billingCounters} counters × ₹{MONTHLY_RATE_PER_COUNTER}
                          </p>
                          <p className="font-bold text-foreground mt-0.5">Monthly Amount to be Paid</p>
                        </div>
                        <p className="text-xl font-bold text-primary">₹{subscriptionAmount}</p>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="yearly" className="mt-6">
                    <div className="rounded-xl bg-primary/10 border border-primary/20 p-6 space-y-5">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-primary" />
                        <h3 className="font-semibold text-foreground">Yearly Plan</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        The fee is collected only based on the number of billing counters as per verification approval. Pay annually and save.
                      </p>
                      <div>
                        <span className="text-sm text-muted-foreground">Rate: </span>
                        <span className="inline-flex rounded-full px-3 py-1 bg-primary/20 text-primary text-sm font-medium">
                          ₹{YEARLY_RATE_PER_COUNTER} per billing counter per year
                        </span>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Number of Billing Counters</label>
                        <input
                          type="number"
                          min={1}
                          max={99}
                          value={billingCounters}
                          onChange={(e) => setBillingCounters(Math.max(1, Math.min(99, parseInt(e.target.value, 10) || 1)))}
                          className="flex h-12 w-full rounded-lg border border-input bg-card px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                        />
                      </div>
                      <div className="flex items-center justify-between rounded-lg bg-primary/20 px-4 py-4 mt-4">
                        <div>
                          <p className="text-sm text-foreground">
                            {billingCounters} counters × ₹{YEARLY_RATE_PER_COUNTER}
                          </p>
                          <p className="font-bold text-foreground mt-0.5">Yearly Amount to be Paid</p>
                        </div>
                        <p className="text-xl font-bold text-primary">₹{subscriptionAmount}</p>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            )}

            {/* Step 5: Verification Photos */}
            {currentStep === 5 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Verification Photos</h2>
                  <p className="text-muted-foreground">Upload photos of your store for verification</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <UploadCard
                    label="Storefront Photo"
                    description="Clear photo of store exterior"
                    file={verificationPhotos.storefront}
                    onFileChange={(file) => setVerificationPhotos(prev => ({ ...prev, storefront: file }))}
                  />

                  <UploadCard
                    label="Inside Store Photo"
                    description="Photo of store interior"
                    file={verificationPhotos.inside}
                    onFileChange={(file) => setVerificationPhotos(prev => ({ ...prev, inside: file }))}
                  />

                  <UploadCard
                    label="Rack Photos"
                    description="Photos of product racks"
                    file={verificationPhotos.racks}
                    onFileChange={(file) => setVerificationPhotos(prev => ({ ...prev, racks: file }))}
                  />

                  <UploadCard
                    label="Product List"
                    description="Image or PDF of product catalog"
                    file={verificationPhotos.productList}
                    onFileChange={(file) => setVerificationPhotos(prev => ({ ...prev, productList: file }))}
                  />
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-border">
              {currentStep > 1 ? (
                <Button variant="outline" onClick={handleBack}>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
              ) : (
                <div />
              )}

              {currentStep < 5 ? (
                <Button onClick={handleNext}>
                  Next
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button onClick={handleVerify} disabled={isSubmitting} variant="success">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      Verify
                      <CheckCircle className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MerchantOnboarding;
