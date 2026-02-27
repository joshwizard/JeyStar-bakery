import type { CakeSize } from "@/types/cake";

export type CartItem = {
  key: string;
  cakeId: string;
  name: string;
  image: string;
  flavor: string;
  size: CakeSize;
  quantity: number;
};

export type CartState = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "key">) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
};
