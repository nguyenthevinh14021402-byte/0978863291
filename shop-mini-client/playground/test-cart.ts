
import { products } from "../src/data/products";

import {
  addToCart,
  updateQuantity,
  removeFromCart,
  countItems,
  calcTotal,
  type CartItem
} from "../src/utils/cart";

import { formatPrice } from "../src/utils/format";

import {
  filterProducts,
  getCategories,
  searchByPriceRange,
  groupByCategory
} from "../src/utils/product";

// Khởi tạo giỏ hàng
let cart: CartItem[] = [];

// Thêm sản phẩm
cart = addToCart(cart, products[0]);
cart = addToCart(cart, products[0], 2);
cart = addToCart(cart, products[3]);

// Kiểm tra giỏ hàng
console.log("Số sản phẩm:", countItems(cart));
console.log("Tổng tiền:", formatPrice(calcTotal(cart)));

// Cập nhật số lượng
cart = updateQuantity(cart, products[0].id, 1);

// Xóa sản phẩm
cart = removeFromCart(cart, products[3].id);

console.log(
  cart.map((item) => `${item.name} x${item.quantity}`)
);

// Danh mục
console.log("Danh mục:", getCategories(products));

// Lọc sản phẩm
console.log(
  "Sinh vật:",
  filterProducts(products, "", "Sinh vật").map(p => p.name)
);

// Tìm sản phẩm theo giá
console.log(
  "Giá từ 150k đến 300k:",
  searchByPriceRange(products, 150000, 300000).map(p => p.name)
);

// Nhóm sản phẩm
console.log(
  "Số lượng theo danh mục:",
  Object.fromEntries(
    Object.entries(groupByCategory(products)).map(
      ([category, items]) => [category, items.length]
    )
  )
);
