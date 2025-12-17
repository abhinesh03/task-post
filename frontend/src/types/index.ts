export interface Product {
  id: number;
  name: string;
  price: string; // Decimal comes as string from JSON often, or number
  image: string;
}

export interface CartItem {
  id: number;
  productId: number;
  quantity: number;
  product: Product;
}

export interface CartResponse {
  items: CartItem[];
  totalCount: number;
  totalPrice: number;
}