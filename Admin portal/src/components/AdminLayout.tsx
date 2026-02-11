import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  HeadphonesIcon, 
  DollarSign, 
  CreditCard, 
  ShieldCheck,
  ChevronLeft
} from "lucide-react";

interface AdminLayoutProps {
  children: React.ReactNode;
  title?: string;
  showBackButton?: boolean;
}

const navItems = [
  { path: "/", icon: LayoutDashboard, label: "Dashboard" },
  { path: "/help-desk", icon: HeadphonesIcon, label: "Help Desk" },
  { path: "/fee-collection", icon: DollarSign, label: "Fee Collection" },
  { path: "/subscriptions", icon: CreditCard, label: "Subscriptions" },
  { path: "/verification", icon: ShieldCheck, label: "Verification" },
];

export const AdminLayout = ({ children, title, showBackButton = false }: AdminLayoutProps) => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            {showBackButton && (
              <Link 
                to="/" 
                className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
                <span className="text-sm font-medium">Back</span>
              </Link>
            )}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-lg">Q</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">QuickQ</h1>
                <p className="text-xs text-muted-foreground">Admin Portal</p>
              </div>
            </div>
          </div>
          
          {title && (
            <h2 className="text-lg font-semibold text-foreground">{title}</h2>
          )}
          
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-medium text-foreground">Admin User</p>
              <p className="text-xs text-muted-foreground">Super Admin</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-medium text-sm">AU</span>
            </div>
          </div>
        </div>
        
        {/* Navigation */}
        <nav className="px-6 pb-0">
          <div className="flex gap-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-t-lg transition-colors ${
                    isActive
                      ? "bg-background text-foreground border-t border-l border-r border-border"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="p-6">
        {children}
      </main>
    </div>
  );
};
