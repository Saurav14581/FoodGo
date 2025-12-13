export type FoodItem = {
  id: string;
  title: string;
  image: string;
  price: number;
  category: string;
  description?: string;
  rating?: number;
  preparationTime?: number;
};

export type Order = {
  id?: string;
  title: string;
  image: string;
  quantity: number;
  price: number;
  total: number;
  date: string;
  status?: "pending" | "preparing" | "ready" | "delivered";
  addons?: Addon[];
};

export type Addon = {
  name: string;
  price: number;
  selected: boolean;
};

export type Category = {
  title: string;
  image: any;
  color?: string;
};
