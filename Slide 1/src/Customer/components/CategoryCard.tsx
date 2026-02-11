import { useNavigate } from "react-router-dom";
import { Category } from "@customer/data/mockData";

interface CategoryCardProps {
  category: Category;
}

const colorClasses: Record<string, string> = {
  grocery: "bg-category-grocery/10 hover:bg-category-grocery/20 border-category-grocery/30",
  snacks: "bg-category-snacks/10 hover:bg-category-snacks/20 border-category-snacks/30",
  sports: "bg-category-sports/10 hover:bg-category-sports/20 border-category-sports/30",
  beauty: "bg-category-beauty/10 hover:bg-category-beauty/20 border-category-beauty/30",
  household: "bg-category-household/10 hover:bg-category-household/20 border-category-household/30",
  pets: "bg-category-pets/10 hover:bg-category-pets/20 border-category-pets/30",
};

export function CategoryCard({ category }: CategoryCardProps) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(`/customer/products/${category.id}`)}
      className={`
        w-full aspect-square rounded-2xl border-2 p-4
        flex flex-col items-center justify-center gap-3
        transition-all duration-200 animate-scale-in
        hover:scale-[1.02] active:scale-[0.98]
        ${colorClasses[category.color]}
      `}
    >
      <span className="text-5xl">{category.icon}</span>
      <span className="font-semibold text-sm text-foreground text-center leading-tight">
        {category.name}
      </span>
    </button>
  );
}
