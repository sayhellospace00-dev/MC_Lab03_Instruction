import { useEffect, useState } from "react";
import type { OrderStatus } from "@/types/order";
 
export const STATUS_STEPS: { value: OrderStatus; label: string }[] = [
  { value: "received", label: "Căng tin đã nhận đơn" },
  { value: "cooking", label: "Bếp đang nấu" },
  { value: "ready", label: "Món đã sẵn sàng" },
  { value: "done", label: "Hoàn tất" },
];
 
// Mô phỏng: mỗi intervalMs tiến thêm một bước
export function useOrderStatus(intervalMs = 4000) {
  const [stepIndex, setStepIndex] = useState(0);
  const isDone = stepIndex === STATUS_STEPS.length - 1;
 
  useEffect(() => {
    if (isDone) return;
    const id = setInterval(() => {
      setStepIndex((current) => current + 1);
    }, intervalMs);
    return () => clearInterval(id); // cleanup: tránh timer chạy ngầm
  }, [isDone, intervalMs]);
 
  return { stepIndex, isDone };
}
