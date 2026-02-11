import { useState } from "react";
import { ArrowLeft, Plus, Trash2, Upload, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Product {
  id: number;
  photo: string;
  name: string;
  expDate: string;
  scaleSize: string;
  qty: number;
  price: number;
}

interface InventoryManagementProps {
  onBack: () => void;
}

const CATEGORIES = [
  { value: "grocery", label: "Grocery", icon: "🛒" },
  { value: "snacks-drinks", label: "Snacks & Drinks", icon: "🍿" },
  { value: "sports-fitness", label: "Sports & Fitness", icon: "⚽" },
  { value: "beauty-wellness", label: "Beauty & Wellness", icon: "💄" },
  { value: "household-lifestyle", label: "Household & Lifestyle", icon: "🏠" },
  { value: "pets", label: "Pets", icon: "🐾" },
];

const sampleProducts: Record<string, Product[]> = {
  grocery: [
    { id: 1, photo: "/placeholder.svg", name: "Basmati Rice", expDate: "2025-12-15", scaleSize: "5kg", qty: 50, price: 450 },
    { id: 2, photo: "/placeholder.svg", name: "Toor Dal", expDate: "2025-08-20", scaleSize: "1kg", qty: 80, price: 180 },
    { id: 3, photo: "/placeholder.svg", name: "Sunflower Oil", expDate: "2025-06-10", scaleSize: "1L", qty: 35, price: 150 },
  ],
  "snacks-drinks": [
    { id: 4, photo: "/placeholder.svg", name: "Lays Classic", expDate: "2025-04-15", scaleSize: "150g", qty: 100, price: 40 },
    { id: 5, photo: "/placeholder.svg", name: "Coca Cola", expDate: "2025-09-30", scaleSize: "2L", qty: 60, price: 90 },
    { id: 6, photo: "/placeholder.svg", name: "Biscuits Pack", expDate: "2025-05-20", scaleSize: "500g", qty: 45, price: 75 },
  ],
  "sports-fitness": [
    { id: 7, photo: "/placeholder.svg", name: "Yoga Mat", expDate: "", scaleSize: "6mm", qty: 20, price: 850 },
    { id: 8, photo: "/placeholder.svg", name: "Dumbbells Set", expDate: "", scaleSize: "5kg pair", qty: 15, price: 1200 },
  ],
  "beauty-wellness": [
    { id: 9, photo: "/placeholder.svg", name: "Face Cream", expDate: "2026-01-15", scaleSize: "100ml", qty: 40, price: 350 },
    { id: 10, photo: "/placeholder.svg", name: "Shampoo", expDate: "2025-11-30", scaleSize: "400ml", qty: 55, price: 280 },
  ],
  "household-lifestyle": [
    { id: 11, photo: "/placeholder.svg", name: "Detergent Powder", expDate: "2026-06-01", scaleSize: "2kg", qty: 70, price: 320 },
    { id: 12, photo: "/placeholder.svg", name: "Floor Cleaner", expDate: "2025-12-20", scaleSize: "1L", qty: 45, price: 150 },
  ],
  pets: [
    { id: 13, photo: "/placeholder.svg", name: "Dog Food", expDate: "2025-10-15", scaleSize: "3kg", qty: 25, price: 680 },
    { id: 14, photo: "/placeholder.svg", name: "Cat Treats", expDate: "2025-07-30", scaleSize: "250g", qty: 35, price: 220 },
  ],
};

const InventoryManagement = ({ onBack }: InventoryManagementProps) => {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  
  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setProducts(sampleProducts[category] || []);
  };
  const [newProduct, setNewProduct] = useState({
    photo: "",
    name: "",
    expDate: "",
    scaleSize: "",
    qty: "",
    price: "",
  });

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.qty || !newProduct.price) {
      return;
    }

    const product: Product = {
      id: Date.now(),
      photo: newProduct.photo || "/placeholder.svg",
      name: newProduct.name,
      expDate: newProduct.expDate,
      scaleSize: newProduct.scaleSize,
      qty: parseInt(newProduct.qty),
      price: parseFloat(newProduct.price),
    };

    setProducts([...products, product]);
    setNewProduct({
      photo: "",
      name: "",
      expDate: "",
      scaleSize: "",
      qty: "",
      price: "",
    });
  };

  const handleRemoveProduct = (id: number) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProduct({ ...newProduct, photo: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  if (!selectedCategory) {
    return (
      <div className="animate-fade-in">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="dashboard-card">
          <h2 className="font-display font-bold text-2xl text-foreground mb-2">
            Inventory Management
          </h2>
          <p className="text-muted-foreground mb-8">
            Select a category to manage your products
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CATEGORIES.map((category) => (
              <button
                key={category.value}
                onClick={() => handleCategorySelect(category.value)}
                className="p-6 bg-muted rounded-xl border-2 border-transparent hover:border-primary hover:bg-accent transition-all duration-300 text-left group"
              >
                <span className="text-4xl mb-3 block">{category.icon}</span>
                <h3 className="font-display font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                  {category.label}
                </h3>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const currentCategory = CATEGORIES.find((c) => c.value === selectedCategory);

  return (
    <div className="animate-fade-in">
      <Button
        variant="ghost"
        onClick={() => setSelectedCategory("")}
        className="mb-6 text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Categories
      </Button>

      <div className="dashboard-card mb-6">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-3xl">{currentCategory?.icon}</span>
          <h2 className="font-display font-bold text-2xl text-foreground">
            {currentCategory?.label}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4 mb-6 p-4 bg-muted rounded-lg">
          <div>
            <Label className="text-sm font-medium mb-2 block">Product Photo</Label>
            <div className="relative">
              <Input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
                id="photo-upload"
              />
              <label
                htmlFor="photo-upload"
                className="flex items-center justify-center h-10 px-4 bg-card border rounded-md cursor-pointer hover:bg-accent transition-colors"
              >
                <Upload className="w-4 h-4 mr-2" />
                {newProduct.photo ? "Change" : "Upload"}
              </label>
            </div>
          </div>
          <div>
            <Label className="text-sm font-medium mb-2 block">Product Name</Label>
            <Input
              placeholder="Enter name"
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct({ ...newProduct, name: e.target.value })
              }
            />
          </div>
          <div>
            <Label className="text-sm font-medium mb-2 block">Exp Date</Label>
            <Input
              type="date"
              value={newProduct.expDate}
              onChange={(e) =>
                setNewProduct({ ...newProduct, expDate: e.target.value })
              }
            />
          </div>
          <div>
            <Label className="text-sm font-medium mb-2 block">Scale/Size</Label>
            <Input
              placeholder="e.g., 500g, 1L"
              value={newProduct.scaleSize}
              onChange={(e) =>
                setNewProduct({ ...newProduct, scaleSize: e.target.value })
              }
            />
          </div>
          <div>
            <Label className="text-sm font-medium mb-2 block">Qty</Label>
            <Input
              type="number"
              placeholder="0"
              value={newProduct.qty}
              onChange={(e) =>
                setNewProduct({ ...newProduct, qty: e.target.value })
              }
            />
          </div>
          <div>
            <Label className="text-sm font-medium mb-2 block">Price (₹)</Label>
            <Input
              type="number"
              placeholder="0.00"
              value={newProduct.price}
              onChange={(e) =>
                setNewProduct({ ...newProduct, price: e.target.value })
              }
            />
          </div>
          <div className="flex items-end">
            <Button onClick={handleAddProduct} className="w-full">
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </div>
        </div>

        <div className="rounded-lg border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="table-header">
                <TableHead className="font-semibold">S.No</TableHead>
                <TableHead className="font-semibold">Photo</TableHead>
                <TableHead className="font-semibold">Product Name</TableHead>
                <TableHead className="font-semibold">Exp Date</TableHead>
                <TableHead className="font-semibold">Scale/Size</TableHead>
                <TableHead className="font-semibold text-right">Qty</TableHead>
                <TableHead className="font-semibold text-right">Price (₹)</TableHead>
                <TableHead className="font-semibold text-center">Remove</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-12">
                    <Package className="w-12 h-12 mx-auto text-muted-foreground/50 mb-3" />
                    <p className="text-muted-foreground">
                      No products yet. Add your first product above.
                    </p>
                  </TableCell>
                </TableRow>
              ) : (
                products.map((product, index) => (
                  <TableRow key={product.id} className="table-row-interactive">
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>
                      <img
                        src={product.photo}
                        alt={product.name}
                        className="w-10 h-10 rounded-md object-cover border"
                      />
                    </TableCell>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell>{product.expDate || "-"}</TableCell>
                    <TableCell>{product.scaleSize || "-"}</TableCell>
                    <TableCell className="text-right">{product.qty}</TableCell>
                    <TableCell className="text-right font-semibold text-primary">
                      ₹{product.price.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveProduct(product.id)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {products.length > 0 && (
          <div className="mt-6 p-4 bg-muted rounded-lg flex justify-between items-center">
            <span className="font-display font-semibold">
              Total Products: {products.length}
            </span>
            <span className="font-display font-semibold">
              Total Inventory Value:{" "}
              <span className="text-primary">
                ₹{products.reduce((sum, p) => sum + p.price * p.qty, 0).toLocaleString()}
              </span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default InventoryManagement;
