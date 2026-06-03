export interface Category {
  id: string;
  slug: string;
  name: string;
  emoji: string;
}

export interface Product {
  id: string;
  name: string;
  categoryId: string;
  /** Цена за единицу товара, в сомони */
  price: number;
  /** Единица измерения: "шт", "кг", "л" и т.п. */
  unit: string;
  emoji: string;
  description: string;
  /** Показывать в блоке популярных товаров на главной */
  popular?: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface User {
  name: string;
  email: string;
  phone: string;
}

export type PaymentMethod = "cash" | "card";

export interface OrderItem {
  productId: string;
  name: string;
  emoji: string;
  unit: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  createdAt: string;
  items: OrderItem[];
  total: number;
  address: string;
  deliveryTime: string;
  payment: PaymentMethod;
  comment?: string;
}
