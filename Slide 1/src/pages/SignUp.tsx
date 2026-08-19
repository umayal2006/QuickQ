import * as React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FormInput } from "@/components/FormInput";
import { PhoneInput } from "@/components/PhoneInput";
import { PasswordStrength } from "@/components/PasswordStrength";
import { useAuth, homePathForRole } from "@/contexts/AuthContext";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { ArrowRight, ArrowLeft } from "lucide-react";

const SignUp: React.FC = () => {
  const navigate = useNavigate();
  const { setSession } = useAuth();
  const [formData, setFormData] = React.useState({
    phone: "",
    countryCode: "+91",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  // Get enrollment data from session
  const enrollData = React.useMemo(() => {
    const data = sessionStorage.getItem("enrollData");
    return data ? JSON.parse(data) : null;
  }, []);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.phone || formData.phone.length < 10) {
      newErrors.phone = "Please enter a valid phone number";
    }

    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.password || formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }
    try {
      const result = await api.signup({
        full_name: enrollData?.fullName || "QuickQ User",
        role: enrollData?.role === "merchant" ? "merchant" : "customer",
        phone: formData.phone,
        country_code: formData.countryCode,
        email: formData.email,
        password: formData.password,
        confirm_password: formData.confirmPassword,
      });
      setSession(result.access_token, result.user);
      if (result.user.role === "merchant") {
        navigate("/merchant-onboarding");
      } else {
        navigate(homePathForRole(result.user.role));
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Sign up failed");
    }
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
            to="/enroll" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </Link>

          <div className="bg-card rounded-2xl shadow-card p-8 animate-slide-up">
            <h1 className="text-3xl font-bold text-foreground mb-2">Create Account</h1>
            <p className="text-muted-foreground mb-8">
              {enrollData?.fullName ? `Welcome, ${enrollData.fullName}!` : "Enter your details to continue"}
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <PhoneInput
                label="Phone Number"
                placeholder="Enter phone number"
                value={formData.phone}
                countryCode={formData.countryCode}
                onChange={(value) => setFormData(prev => ({ ...prev, phone: value }))}
                onCountryCodeChange={(code) => setFormData(prev => ({ ...prev, countryCode: code }))}
                error={errors.phone}
              />

              <FormInput
                label="Email ID"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                error={errors.email}
              />

              <div className="space-y-2">
                <FormInput
                  label="Password"
                  type="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  error={errors.password}
                />
                <PasswordStrength password={formData.password} />
              </div>

              <FormInput
                label="Confirm Password"
                type="password"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                error={errors.confirmPassword}
              />

              <Button type="submit" className="w-full" size="lg">
                Proceed
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </form>

            <p className="text-center text-sm text-muted-foreground mt-6">
              Already have an account?{" "}
              <Link to="/login" className="text-primary font-medium hover:underline">
                Login
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SignUp;
