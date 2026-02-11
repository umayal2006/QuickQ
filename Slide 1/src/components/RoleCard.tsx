import * as React from "react";
import { cn } from "@/lib/utils";
import { User, Store, Check } from "lucide-react";

interface RoleCardProps {
  role: "customer" | "merchant";
  title: string;
  description: string;
  isSelected: boolean;
  onSelect: () => void;
}

export const RoleCard: React.FC<RoleCardProps> = ({
  role,
  title,
  description,
  isSelected,
  onSelect,
}) => {
  const Icon = role === "customer" ? User : Store;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "relative flex flex-col items-center gap-4 p-6 rounded-xl border-2 transition-all duration-300",
        "hover:shadow-card-hover cursor-pointer w-full",
        isSelected
          ? "border-primary bg-accent shadow-card-hover"
          : "border-input bg-card hover:border-primary/50 shadow-card"
      )}
    >
      {isSelected && (
        <div className="absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-full bg-primary">
          <Check className="h-4 w-4 text-primary-foreground" />
        </div>
      )}
      
      <div
        className={cn(
          "flex h-16 w-16 items-center justify-center rounded-full transition-colors duration-300",
          isSelected ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
        )}
      >
        <Icon className="h-8 w-8" />
      </div>
      
      <div className="text-center">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground mt-1">{description}</p>
      </div>
    </button>
  );
};
