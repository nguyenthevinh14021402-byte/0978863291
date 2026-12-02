
import type { Product } from "../data/products";
import ProductCard from "./ProductCard";

interface ProductListProps {
  products: Product[];
  onAdd: (product: Product) => void;
}

function ProductList({
  products,
  onAdd
}: ProductListProps) {
  if (products.length === 0) {
    return <p>Không tìm thấy sản phẩm.</p>;
  }

  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAdd={onAdd}
        />
      ))}
    </div>
  );
}

export default ProductList;
