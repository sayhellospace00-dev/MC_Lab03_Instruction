import { createContext, useContext, useState, type ReactNode } from "react";
import type { Dish } from "@/types/menu";
 
type MenuContextValue = {
  selectedDish: Dish | null;
  selectDish: (dish: Dish) => void;
  favoriteIds: string[];
  toggleFavorite: (id: string) => void;
};
 
const MenuContext = createContext<MenuContextValue | null>(null);
 
export function MenuProvider({ children }: { children: ReactNode }) {
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
 
  function toggleFavorite(id: string) {
    setFavoriteIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }
 
  return (
    <MenuContext.Provider
      value={{
        selectedDish,
        selectDish: setSelectedDish,
        favoriteIds,
        toggleFavorite,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
}
 
export function useMenuContext(): MenuContextValue {
  const context = useContext(MenuContext);
  if (context === null) {
    throw new Error("useMenuContext phải nằm trong MenuProvider");
  }
  return context;
}
