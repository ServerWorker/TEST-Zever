import { useState, type ReactNode, useEffect } from "react";
import {
  StoreContext,
  ADMIN_PASSWORD,
  ADMIN_PHONE,
  type JewelryItem,
} from "./jewelryStore";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("zevar_admin_auth") === "true";
    }
    return false;
  });
  const [items, setItems] = useState<JewelryItem[]>([]);
  const [loading, setLoading] = useState(false); // No loading needed for static site

  // Static data for demo (optional)
  useEffect(() => {
    // If you want to preload some demo items, uncomment below
    // const demoItems: JewelryItem[] = [
    //   {
    //     id: "1",
    //     title: "Heritage Haaram",
    //     description: "Handcrafted gold necklace",
    //     material: "22K Gold",
    //     price: "₹ 2,50,000",
    //     imageUrl: "/src/assets/jewel-1.png",
    //     createdAt: Date.now(),
    //   },
    // ];
    // setItems(demoItems);
    setLoading(false);
  }, []);

  const login = (phone: string, password: string): boolean => {
    if (password === ADMIN_PASSWORD && phone === ADMIN_PHONE) {
      setIsAdminLoggedIn(true);
      localStorage.setItem("zevar_admin_auth", "true");
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem("zevar_admin_auth");
  };

  const addItem = async (item: Omit<JewelryItem, "id" | "createdAt">) => {
    // Simulate adding item locally (no backend)
    const newItem: JewelryItem = {
      ...item,
      id: Math.random().toString(36).substring(2),
      createdAt: Date.now(),
    };
    setItems((prev) => [newItem, ...prev]);
    console.log("Item added locally (demo mode):", newItem);
    // No alert for failure since it's demo
  };

  const removeItem = async (id: string) => {
    // Simulate removal locally
    setItems((prev) => prev.filter((i) => i.id !== id));
    console.log("Item removed locally (demo mode):", id);
  };

  return (
    <StoreContext.Provider
      value={{
        isAdminLoggedIn,
        items,
        loading,
        login,
        logout,
        addItem,
        removeItem,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}
