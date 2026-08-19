import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeToggle } from "@/components/ThemeToggle";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Enroll from "./pages/Enroll";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import MerchantOnboarding from "./pages/MerchantOnboarding";
import NotFound from "./pages/NotFound";
import AdminDashboard from "./pages/AdminDashboard";
import AdminPlaceholder from "./pages/AdminPlaceholder";
import HelpDesk from "./pages/HelpDesk";
import FeeCollection from "./pages/FeeCollection";
import Subscriptions from "./pages/Subscriptions";
import Verification from "./pages/Verification";
import VerificationDocuments from "./pages/VerificationDocuments";
import CustomerApp from "./Customer/App";
import MerchantHubApp from "./MerchantHub/App";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />

          <BrowserRouter>
            <ThemeToggle />
            <Routes>
            {/* Admin first */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/help-desk" element={<HelpDesk />} />
            <Route path="/admin/fee-collection" element={<FeeCollection />} />
            <Route path="/admin/subscriptions" element={<Subscriptions />} />
            <Route path="/admin/verification" element={<Verification />} />
            <Route path="/admin/verification/documents/:shopId" element={<VerificationDocuments />} />

            {/* Slide 1: Landing, auth, onboarding */}
            <Route path="/" element={<Landing />} />
            <Route path="/enroll" element={<Enroll />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/login" element={<Login />} />
            <Route path="/merchant-onboarding" element={<MerchantOnboarding />} />

            {/* Customer and Merchant Hub in parallel */}
            <Route path="/customer/*" element={<CustomerApp />} />
            <Route path="/merchant/*" element={<MerchantHubApp />} />

            {/* catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default App;
