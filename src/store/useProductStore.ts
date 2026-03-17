import { create } from "zustand";
import type { Product } from "../types/product";

interface ProductState {
  products: Product[];
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
}

const sampleProducts: Product[] = [
  {
    id: "1",
    name: "Wireless Headphones",
    description: "Premium noise-cancelling wireless headphones.",
    price: 149.99,
    image: "https://placehold.co/300x200?text=Headphones",
  },
  {
    id: "2",
    name: "Mechanical Keyboard",
    description: "RGB mechanical keyboard with tactile switches.",
    price: 89.99,
    image: "https://placehold.co/300x200?text=Keyboard",
  },
  {
    id: "3",
    name: "Ergonomic Mouse",
    description: "Ergonomic wireless mouse with adjustable DPI.",
    price: 49.99,
    image: "https://placehold.co/300x200?text=Mouse",
  },
  {
    id: "4",
    name: "USB-C Hub",
    description: "7-in-1 USB-C hub with HDMI and SD card reader.",
    price: 39.99,
    image: "https://placehold.co/300x200?text=USB-C+Hub",
  },
];

export const useProductStore = create<ProductState>((set) => ({
  products: sampleProducts,
  selectedProduct: null,
  setSelectedProduct: (product) => set({ selectedProduct: product }),
}));
