export type CakeCategory =
  | "Birthday Cakes"
  | "Wedding Cakes"
  | "Graduation Cakes"
  | "Kids Theme Cakes"
  | "Custom Cakes"
  | "Cupcakes"
  | "Anniversary Cakes";

export type CakeSize = {
  label: string;
  servings: string;
  price: number;
};

export type Cake = {
  id: string;
  name: string;
  category: CakeCategory;
  image: string;
  gallery: string[];
  description: string;
  flavors: string[];
  sizes: CakeSize[];
  rating: number;
};
