import { LucideIcon } from "lucide-react";

interface DashboardCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  onClick: () => void;
  colorClass?: string;
}

const DashboardCard = ({ title, description, icon: Icon, onClick, colorClass = "bg-primary" }: DashboardCardProps) => {
  return (
    <div
      onClick={onClick}
      className="dashboard-card dashboard-card-interactive group"
    >
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-lg ${colorClass} transition-transform duration-300 group-hover:scale-110`}>
          <Icon className="w-6 h-6 text-primary-foreground" />
        </div>
        <div className="flex-1">
          <h3 className="font-display font-semibold text-lg text-card-foreground mb-1">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
