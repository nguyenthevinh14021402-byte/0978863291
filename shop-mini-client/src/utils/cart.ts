
import type { Product } from "../data/products";

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  stock: number;
}

// Thêm sản phẩm vào giỏ
export function addToCart(
  cart: CartItem[],
  product: Product,
  quantity: number = 1
): CartItem[] {
  if (quantity <= 0 || product.stock <= 0) {
    return cart;
  }

  const existing = cart.find(
    (item) => item.id === product.id
  );

  if (existing) {
    return cart.map((item) =>
      item.id === product.id
        ? {
            ...item,
            quantity: Math.min(
              item.quantity + quantity,
              product.stock
            )
          }
        : item
    );
  }

  return [
    ...cart,
    {
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: Math.min(quantity, product.stock),
      stock: product.stock
    }
  ];
}

// Cập nhật số lượng
export function updateQuantity(
  cart: CartItem[],
  id: number,
  quantity: number
): CartItem[] {
  if (quantity <= 0) {
    return removeFromCart(cart, id);
  }

  return cart.map((item) =>
    item.id === id
      ? {
          ...item,
          quantity: Math.min(quantity, item.stock)
        }
      : item
  );
}

// Xóa sản phẩm
export function removeFromCart(
  cart: CartItem[],
  id: number
): CartItem[] {
  return cart.filter((item) => item.id !== id);
}

// Đếm tổng số lượng sản phẩm
export function countItems(cart: CartItem[]): number {
  return cart.reduce(
    (total, item) => total + item.quantity,
    0
  );
}

// Tính tổng tiền
export function calcTotal(cart: CartItem[]): number {
  return cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
}
