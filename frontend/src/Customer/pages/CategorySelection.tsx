import { useEffect, useState } from "react";
import { Header } from "@customer/components/Header";
import { CategoryCard } from "@customer/components/CategoryCard";
import { StickyCartBar } from "@customer/components/StickyCartBar";
import type { Category } from "@customer/data/mockData";
import { api } from "@/lib/api";

export default function CategorySelection() {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    api.categories().then(setCategories).catch(() => setCategories([]));
  }, []);
  return (
    <div className="min-h-screen bg-background pb-24">
      <Header showBack showStoreInfo />
      
      <div className="max-w-lg mx-auto px-4 pt-6">
        <div className="mb-6 animate-fade-in">
          <h1 className="text-xl font-bold text-foreground">
            What are you looking for?
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Browse our categories
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {categories.map((category, index) => (
            <div key={category.id} style={{ animationDelay: `${index * 0.05}s` }}>
              <CategoryCard category={category} />
            </div>
          ))}
        </div>
      </div>

      <StickyCartBar />
    </div>
  );
}
