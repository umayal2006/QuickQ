import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

interface AdminCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  to: string;
  color: "accent" | "primary" | "warning" | "info";
  stats?: {
    label: string;
    value: string | number;
  };
}

const colorClasses = {
  accent: "bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground",
  primary: "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground",
  warning: "bg-warning/10 text-warning group-hover:bg-warning group-hover:text-warning-foreground",
  info: "bg-info/10 text-info group-hover:bg-info group-hover:text-info-foreground",
};

export const AdminCard = ({ title, description, icon: Icon, to, color, stats }: AdminCardProps) => {
  return (
    <Link to={to} className="group admin-card-interactive block">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-colors ${colorClasses[color]}`}>
          <Icon className="w-7 h-7" />
        </div>
        {stats && (
          <div className="text-right">
            <p className="text-2xl font-bold text-foreground">{stats.value}</p>
            <p className="text-xs text-muted-foreground">{stats.label}</p>
          </div>
        )}
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-accent transition-colors">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground">
        {description}
      </p>
    </Link>
  );
};
