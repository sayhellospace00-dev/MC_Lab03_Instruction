import { createContext, useContext, useState, type ReactNode } from "react";
import type { Order } from "@/types/order";
 
type OrderContextValue = {
  order: Order | null;
  setOrder: (order: Order | null) => void;
};
 
const OrderContext = createContext<OrderContextValue | null>(null);
 
export function OrderProvider({ children }: { children: ReactNode }) {
  const [order, setOrder] = useState<Order | null>(null);
  return (
    <OrderContext.Provider value={{ order, setOrder }}>
      {children}
    </OrderContext.Provider>
  );
}
 
export function useOrder(): OrderContextValue {
  const context = useContext(OrderContext);
  if (context === null) {
    throw new Error("useOrder phải nằm trong OrderProvider");
  }
  return context;
}
