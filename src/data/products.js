// ─────────────────────────────────────────────
// DATA FILE — products.js
// CO2: Immutable data using const
// All product info lives here, imported where needed
// ─────────────────────────────────────────────

export const PRODUCTS = [
  { id: 1, name: "Full Cream Milk",  price: 60,  unit: "1 Litre",  icon: "🥛", category: "milk",     desc: "Fresh and creamy milk from our Gir cows." },
  { id: 2, name: "Toned Milk",       price: 48,  unit: "1 Litre",  icon: "🍼", category: "milk",     desc: "Low-fat milk, great for daily use." },
  { id: 3, name: "A2 Desi Ghee",     price: 820, unit: "500 ml",   icon: "🧈", category: "dairy",    desc: "Hand-churned ghee from grass-fed cows." },
  { id: 4, name: "Fresh Paneer",     price: 180, unit: "250 g",    icon: "🧀", category: "dairy",    desc: "Soft paneer made fresh every morning." },
  { id: 5, name: "Curd / Dahi",      price: 55,  unit: "400 g",    icon: "🫙", category: "dairy",    desc: "Thick, probiotic curd set overnight." },
  { id: 6, name: "Mastitis Spray",   price: 340, unit: "200 ml",   icon: "💊", category: "medicine", desc: "Vet-approved spray for udder infections." },
  { id: 7, name: "Calcium Bolus",    price: 210, unit: "10 tabs",  icon: "💉", category: "medicine", desc: "Prevents milk fever after calving." },
  { id: 8, name: "Cattle Dewormer",  price: 150, unit: "1 Litre",  icon: "🩺", category: "medicine", desc: "Oral dewormer for internal parasites." },
];

export const TABS = [
  { key: "all",      label: "All Products" },
  { key: "milk",     label: "Milk"         },
  { key: "dairy",    label: "Dairy"        },
  { key: "medicine", label: "Medicine"     },
];
