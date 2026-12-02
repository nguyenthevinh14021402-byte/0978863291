
import type { Product } from "../data/products";

// Lọc sản phẩm theo tên và danh mục
export function filterProducts(
  products: Product[],
  keyword: string = "",
  category: string = "Tất cả"
): Product[] {
  return products.filter((product) => {
    const matchName = product.name
      .toLowerCase()
      .includes(keyword.toLowerCase());

    const matchCategory =
      category === "Tất cả" ||
      product.category === category;

    return matchName && matchCategory;
  });
}

// Lấy danh sách danh mục
export function getCategories(products: Product[]): string[] {
  return [
    "Tất cả",
    ...new Set(products.map((product) => product.category))
  ];
}

// Tìm sản phẩm theo khoảng giá
export function searchByPriceRange(
  products: Product[],
  minPrice: number,
  maxPrice: number
): Product[] {
  return products.filter(
    (product) =>
      product.price >= minPrice &&
      product.price <= maxPrice
  );
}

// Nhóm sản phẩm theo danh mục
export function groupByCategory(
  products: Product[]
): Record<string, Product[]> {
  return products.reduce((groups, product) => {
    if (!groups[product.category]) {
      groups[product.category] = [];
    }

    groups[product.category].push(product);

    return groups;
  }, {} as Record<string, Product[]>);
}
