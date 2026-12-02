import { useCallback, useEffect, useState } from "react";
import type { Dish } from "@/types/menu";
import { fetchMenu } from "../services/menuService";
 
export function useMenu() {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
 
  useEffect(() => {
    let isActive = true; // cờ: component còn trên màn hình hay không
 
    async function load() {
      try {
        const data = await fetchMenu();
        if (isActive) setDishes(data);
      } catch (e: unknown) {
        if (isActive) setError(e instanceof Error ? e.message : "Lỗi lạ");
      } finally {
        if (isActive) setIsLoading(false);
      }
    }
 
    load();
 
    return () => {
      isActive = false; // cleanup: bỏ qua kết quả về trễ
    };
  }, [attempt]);
 
  const retry = useCallback(() => {
    setError(null);
    setIsLoading(true);
    setAttempt((current) => current + 1); // đổi dependency -> effect chạy lại
  }, []);
 
  return { dishes, isLoading, error, retry };
}