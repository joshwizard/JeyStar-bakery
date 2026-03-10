import type { CartItem } from "@/types/cart";

export type Order = {
  id: string;
  userId?: string;
  customerName: string;
  customerEmail: string;
  phone: string;
  deliveryDate: string;
  location: string;
  instructions: string;
  paymentMethod: "M-Pesa";
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status?: "pending" | "completed" | "cancelled";
  createdAt: string;
};

export type OrderState = {
  orders: Order[];
  addOrder: (order: Omit<Order, "id" | "createdAt">) => string;
};
