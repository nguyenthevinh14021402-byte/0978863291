
import type { Product } from "../data/products";
import { formatPrice } from "../utils/format";

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

function ProductCard({
  product,
  onAdd
}: ProductCardProps) {
  const outOfStock = product.stock === 0;

  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
      />

      <div className="product-info">
        <small>{product.category}</small>

        <h3>{product.name}</h3>

        <p>{product.description}</p>

        <strong className="price">
          {formatPrice(product.price)}
        </strong>

        {outOfStock && (
          <span className="out-stock">
            Hết hàng
          </span>
        )}

        {!outOfStock && product.stock <= 3 && (
          <span className="low-stock">
            Chỉ còn {product.stock} sản phẩm
          </span>
        )}

        <button
          className="buy-btn"
          disabled={outOfStock}
          onClick={() => onAdd(product)}
        >
          {outOfStock ? "Hết hàng" : "Thêm vào giỏ"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
