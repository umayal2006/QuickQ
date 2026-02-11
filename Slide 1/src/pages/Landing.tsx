import * as React from "react";
import { Link } from "react-router-dom";
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Button } from "@/components/ui/button";
import { HeroScene } from "@/components/HeroScene";
import { Zap, Shield, Clock } from "lucide-react";

const Landing: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* 3D Background */}
        <div className="absolute inset-0 z-0">
          <Canvas
            camera={{ position: [0, 0, 6], fov: 50 }}
            gl={{ alpha: true, antialias: true }}
            dpr={[1, 2]}
          >
            <Suspense fallback={null}>
              <HeroScene />
            </Suspense>
          </Canvas>
        </div>
        {/* Gradient overlay for readability */}
        <div className="absolute inset-0 z-[1] gradient-hero opacity-85" aria-hidden />
        {/* Background pattern */}
        <div className="absolute inset-0 z-[2] opacity-10 pointer-events-none">
          <div className="absolute top-20 left-20 w-72 h-72 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
        </div>

        {/* Navbar */}
        <nav className="absolute top-0 left-0 right-0 z-50 pointer-events-auto">
          <div className="container mx-auto px-4">
            <div className="flex h-20 items-center justify-between">
              <span className="text-2xl font-bold text-primary-foreground">QuickQ</span>
              <Button variant="hero-outline" size="default" asChild>
                <Link to="/login">Login</Link>
              </Button>
            </div>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 text-center pointer-events-auto">
          <div className="max-w-3xl mx-auto animate-slide-up">
            <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 tracking-tight">
              QuickQ
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 font-light">
              Skip the wait. Step into flow.
            </p>
            <ul className="text-left max-w-md mx-auto mb-10 space-y-3 text-primary-foreground/90">
              <li className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-primary-foreground shrink-0" />
                Queue-free shopping — browse, cart, and pay from your device
              </li>
              <li className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-primary-foreground shrink-0" />
                Instant QR after payment — show at packing for quick verification
              </li>
              <li className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-primary-foreground shrink-0" />
                Merchant hub — sales, inventory, fees, and subscriptions in one place
              </li>
              <li className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-primary-foreground shrink-0" />
                One login — access as Customer, Merchant, or Admin
              </li>
            </ul>
            <Button variant="hero" size="xl" asChild className="bg-card text-primary hover:bg-card/90">
              <Link to="/login">Login</Link>
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce pointer-events-none">
          <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/50 flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-primary-foreground/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 bg-background overflow-hidden">
        {/* Decorative background */}
        <div className="absolute inset-0 opacity-[0.03]" aria-hidden>
          <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="features-grid" width="48" height="48" patternUnits="userSpaceOnUse">
                <path d="M 48 0 L 0 0 0 48" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#features-grid)" className="text-primary" />
          </svg>
        </div>
        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why QuickQ?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Streamlined onboarding for customers and merchants alike
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: Zap,
                title: "Fast Onboarding",
                description: "Get started in minutes with our streamlined verification process",
              },
              {
                icon: Shield,
                title: "Secure & Verified",
                description: "Bank-grade security with comprehensive document verification",
              },
              {
                icon: Clock,
                title: "Zero Wait Time",
                description: "Skip the queues and manage everything from your device",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center p-8 rounded-2xl bg-card shadow-card hover:shadow-card-hover transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent mb-5">
                  <feature.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Ready to get started?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Join thousands of businesses and customers already using QuickQ
          </p>
          <ul className="text-left max-w-lg mx-auto mb-8 space-y-2 text-primary-foreground/90 text-sm">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground shrink-0" />
              Customers: shop and get a QR confirmation at checkout
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground shrink-0" />
              Merchants: manage your store from the hub after login
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground shrink-0" />
              Admins: use admin@quickq.com to access the admin portal
            </li>
          </ul>
          <Button variant="hero" size="xl" asChild className="bg-card text-primary hover:bg-card/90">
            <Link to="/login">Login</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-card border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 QuickQ. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
