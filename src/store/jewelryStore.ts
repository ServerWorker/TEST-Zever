import { createContext, useContext } from "react";

export interface JewelryItem {
  id: string;
  title: string;
  description: string;
  material: string;
  price: string;
  imageUrl: string; // base64 or object URL
  createdAt: number;
}

export interface StoreState {
  isAdminLoggedIn: boolean;
  items: JewelryItem[];
  loading: boolean;
  login: (phone: string, password: string) => boolean;
  logout: () => void;
  addItem: (item: Omit<JewelryItem, "id" | "createdAt">) => Promise<void>;
  removeItem: (id: string) => Promise<void>;
}

// --- Configuration ---
export const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || "Password"; 
export const ADMIN_PHONE = import.meta.env.VITE_ADMIN_PHONE || "9246362065"; 

export const StoreContext = createContext<StoreState | null>(null);

export function useStore(): StoreState {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
