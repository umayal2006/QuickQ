import * as React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FormInput } from "@/components/FormInput";
import { RoleCard } from "@/components/RoleCard";
import { ArrowRight, ArrowLeft } from "lucide-react";

const Enroll: React.FC = () => {
  const navigate = useNavigate();
  const [fullName, setFullName] = React.useState("");
  const [selectedRole, setSelectedRole] = React.useState<"customer" | "merchant" | null>(null);
  const [error, setError] = React.useState("");

  const isValid = fullName.trim().length > 0 && selectedRole !== null;

  const handleNext = () => {
    if (!isValid) {
      setError("Please enter your name and select a role");
      return;
    }
    // Store the enrollment data in sessionStorage for the signup page
    sessionStorage.setItem("enrollData", JSON.stringify({ fullName, role: selectedRole }));
    navigate("/signup");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <Link to="/" className="text-2xl font-bold text-primary">
              QuickQ
            </Link>
            <Button variant="outline" size="sm" asChild>
              <Link to="/login">Login</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-12 px-4">
        <div className="max-w-xl mx-auto">
          {/* Back button */}
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to home</span>
          </Link>

          <div className="bg-card rounded-2xl shadow-card p-8 animate-slide-up">
            <h1 className="text-3xl font-bold text-foreground mb-2">Enroll As</h1>
            <p className="text-muted-foreground mb-8">
              Tell us about yourself to get started
            </p>

            {/* Full Name Input */}
            <div className="mb-8">
              <FormInput
                label="Full Name"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  setError("");
                }}
              />
            </div>

            {/* Role Selection */}
            <div className="mb-8">
              <label className="text-sm font-medium text-foreground mb-4 block">
                Select your role
              </label>
              <div className="grid sm:grid-cols-2 gap-4">
                <RoleCard
                  role="customer"
                  title="Customer"
                  description="Shop faster with quick checkout"
                  isSelected={selectedRole === "customer"}
                  onSelect={() => {
                    setSelectedRole("customer");
                    setError("");
                  }}
                />
                <RoleCard
                  role="merchant"
                  title="Merchant"
                  description="Sell and grow your business"
                  isSelected={selectedRole === "merchant"}
                  onSelect={() => {
                    setSelectedRole("merchant");
                    setError("");
                  }}
                />
              </div>
            </div>

            {error && (
              <p className="text-sm text-destructive mb-4">{error}</p>
            )}

            {/* Next Button */}
            <Button
              onClick={handleNext}
              disabled={!isValid}
              className="w-full"
              size="lg"
            >
              Next
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Enroll;
