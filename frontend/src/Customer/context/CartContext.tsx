import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Product, BAG_COST, GST_PERCENTAGE, HANDLING_FEE, PLATFORM_FEE } from "@customer/data/mockData";
import { api } from "@/lib/api";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getItemQuantity: (productId: string) => number;
  needsBag: boolean;
  setNeedsBag: (value: boolean) => void;
  
  // Store selection
  selectedStore: string;
  selectedLocation: string;
  purchaseMode: "in-store" | "take-away" | null;
  setSelectedStore: (store: string) => void;
  setSelectedLocation: (location: string) => void;
  setPurchaseMode: (mode: "in-store" | "take-away") => void;
  
  // Calculations
  itemTotal: number;
  gstAmount: number;
  handlingFee: number;
  pickingFee: number;
  bagCost: number;
  bagFee: number;
  totalAmount: number;
  totalItems: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [needsBag, setNeedsBag] = useState(false);
  const [selectedStore, setSelectedStore] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [purchaseMode, setPurchaseMode] = useState<"in-store" | "take-away" | null>(null);
  const [bagCostUnit, setBagCostUnit] = useState(BAG_COST);
  const [gstPercentage, setGstPercentage] = useState(GST_PERCENTAGE);
  const [handlingFeeUnit, setHandlingFeeUnit] = useState(HANDLING_FEE);
  const [platformFeeUnit, setPlatformFeeUnit] = useState(PLATFORM_FEE);

  useEffect(() => {
    api.pricing().then((pricing) => {
      setBagCostUnit(pricing.bagCost);
      setGstPercentage(pricing.gstPercentage);
      setHandlingFeeUnit(pricing.handlingFee);
      setPlatformFeeUnit(pricing.platformFee);
    }).catch(() => {
      /* keep bundled fallbacks */
    });
  }, []);

  const addItem = (product: Product) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    setNeedsBag(false);
  };

  const getItemQuantity = (productId: string) => {
    const item = items.find((item) => item.product.id === productId);
    return item?.quantity || 0;
  };

  // Calculations
  const itemTotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const gstAmount = Math.round(itemTotal * (gstPercentage / 100));
  const handlingFee = items.length > 0 ? handlingFeeUnit : 0;
  const pickingFee = purchaseMode !== "in-store" && items.length > 0 ? platformFeeUnit : 0;
  const bagCost = needsBag ? bagCostUnit : 0;
  const totalAmount = itemTotal + gstAmount + handlingFee + pickingFee + bagCost;
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        getItemQuantity,
        needsBag,
        setNeedsBag,
        selectedStore,
        selectedLocation,
        purchaseMode,
        setSelectedStore,
        setSelectedLocation,
        setPurchaseMode,
        itemTotal,
        gstAmount,
        handlingFee,
        pickingFee,
        bagCost,
        bagFee: bagCostUnit,
        totalAmount,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
