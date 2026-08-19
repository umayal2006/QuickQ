// Mock data for QuickQ app

export interface Store {
  id: string;
  name: string;
  locations: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Product {
  id: string;
  name: string;
  categoryId: string;
  price: number;
  size: string;
  image: string;
}

export const stores: Store[] = [
  { id: "1", name: "Dmart", locations: ["Velacherry", "Tambaram", "Medavakkam", "TNagar"] },
  { id: "2", name: "FreshToday", locations: ["Anna Nagar", "Sembakkam", "Chrompet"] },
  { id: "3", name: "Reliance", locations: ["Pallavaram", "Kotturpuram", "Mudichur"] },
  { id: "4", name: "Nilgiris", locations: ["Shollinganallur", "Egmore", "Vadapalani"] },
  { id: "5", name: "BigBasket", locations: ["Camp Road", "Alandhur", "Trisulam"] },
];

export const categories: Category[] = [
  { id: "grocery", name: "Grocery & Kitchen", icon: "🥬", color: "grocery" },
  { id: "snacks", name: "Snacks & Drinks", icon: "🍿", color: "snacks" },
  { id: "sports", name: "Sports & Fitness", icon: "⚽", color: "sports" },
  { id: "beauty", name: "Beauty & Wellness", icon: "💄", color: "beauty" },
  { id: "household", name: "Household & Lifestyle", icon: "🏠", color: "household" },
  { id: "pets", name: "Pets", icon: "🐾", color: "pets" },
];

export const products: Product[] = [
  // Grocery & Kitchen
  { id: "g1", name: "Organic Bananas", categoryId: "grocery", price: 45, size: "1 kg", image: "🍌" },
  { id: "g2", name: "Fresh Tomatoes", categoryId: "grocery", price: 35, size: "500g", image: "🍅" },
  { id: "g3", name: "Whole Wheat Bread", categoryId: "grocery", price: 55, size: "400g", image: "🍞" },
  { id: "g4", name: "Farm Fresh Eggs", categoryId: "grocery", price: 85, size: "12 pcs", image: "🥚" },
  { id: "g5", name: "Organic Milk", categoryId: "grocery", price: 65, size: "1L", image: "🥛" },
  { id: "g6", name: "Brown Rice", categoryId: "grocery", price: 120, size: "1 kg", image: "🍚" },
  { id: "g7", name: "Olive Oil", categoryId: "grocery", price: 450, size: "500ml", image: "🫒" },
  { id: "g8", name: "Fresh Spinach", categoryId: "grocery", price: 30, size: "250g", image: "🥬" },

  // Snacks & Drinks
  { id: "s1", name: "Potato Chips", categoryId: "snacks", price: 40, size: "150g", image: "🍟" },
  { id: "s2", name: "Cola", categoryId: "snacks", price: 45, size: "500ml", image: "🥤" },
  { id: "s3", name: "Dark Chocolate", categoryId: "snacks", price: 120, size: "100g", image: "🍫" },
  { id: "s4", name: "Mixed Nuts", categoryId: "snacks", price: 180, size: "200g", image: "🥜" },
  { id: "s5", name: "Orange Juice", categoryId: "snacks", price: 85, size: "1L", image: "🧃" },
  { id: "s6", name: "Popcorn", categoryId: "snacks", price: 60, size: "100g", image: "🍿" },

  // Sports & Fitness
  { id: "sp1", name: "Protein Bar", categoryId: "sports", price: 150, size: "60g", image: "💪" },
  { id: "sp2", name: "Sports Drink", categoryId: "sports", price: 55, size: "500ml", image: "🥤" },
  { id: "sp3", name: "Yoga Mat", categoryId: "sports", price: 899, size: "6mm", image: "🧘" },
  { id: "sp4", name: "Resistance Band", categoryId: "sports", price: 299, size: "Set of 3", image: "🏋️" },

  // Beauty & Wellness
  { id: "b1", name: "Face Wash", categoryId: "beauty", price: 199, size: "100ml", image: "🧴" },
  { id: "b2", name: "Moisturizer", categoryId: "beauty", price: 350, size: "50ml", image: "✨" },
  { id: "b3", name: "Lip Balm", categoryId: "beauty", price: 120, size: "4.5g", image: "💋" },
  { id: "b4", name: "Sunscreen SPF50", categoryId: "beauty", price: 450, size: "50ml", image: "☀️" },

  // Household & Lifestyle
  { id: "h1", name: "Dish Soap", categoryId: "household", price: 85, size: "500ml", image: "🧼" },
  { id: "h2", name: "Floor Cleaner", categoryId: "household", price: 150, size: "1L", image: "🧹" },
  { id: "h3", name: "Tissue Paper", categoryId: "household", price: 75, size: "2 rolls", image: "🧻" },
  { id: "h4", name: "LED Bulb", categoryId: "household", price: 199, size: "9W", image: "💡" },

  // Pets
  { id: "p1", name: "Dog Food", categoryId: "pets", price: 450, size: "1 kg", image: "🐕" },
  { id: "p2", name: "Cat Treats", categoryId: "pets", price: 180, size: "100g", image: "🐱" },
  { id: "p3", name: "Pet Shampoo", categoryId: "pets", price: 299, size: "250ml", image: "🧴" },
  { id: "p4", name: "Chew Toy", categoryId: "pets", price: 150, size: "1 pc", image: "🦴" },
];

export const BAG_COST = 5;
export const GST_PERCENTAGE = 5;
export const HANDLING_FEE = 5;
export const PLATFORM_FEE = 2;
