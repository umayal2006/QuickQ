import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import type { Category, Product } from "@customer/data/mockData";
import { Header } from "@customer/components/Header";
import { ProductCard } from "@customer/components/ProductCard";
import { StickyCartBar } from "@customer/components/StickyCartBar";
import { api } from "@/lib/api";

export default function ProductListing() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [category, setCategory] = useState<Category | undefined>();
  const [categoryProducts, setCategoryProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (!categoryId) {
      return;
    }
    api.categories().then((cats) => setCategory(cats.find((c) => c.id === categoryId)));
    api.products(categoryId).then(setCategoryProducts).catch(() => setCategoryProducts([]));
  }, [categoryId]);

  if (!category) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Category not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <Header showBack showStoreInfo />
      
      <div className="max-w-lg mx-auto px-4 pt-6">
        {/* Category Header */}
        <div className="flex items-center gap-3 mb-6 animate-fade-in">
          <span className="text-3xl">{category.icon}</span>
          <div>
            <h1 className="text-xl font-bold text-foreground">{category.name}</h1>
            <p className="text-sm text-muted-foreground">
              {categoryProducts.length} products
            </p>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-3">
          {categoryProducts.map((product, index) => (
            <div key={product.id} style={{ animationDelay: `${index * 0.03}s` }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {categoryProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No products in this category</p>
          </div>
        )}
      </div>

      <StickyCartBar />
    </div>
  );
}
