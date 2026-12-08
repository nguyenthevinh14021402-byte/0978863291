import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";
import ProductList from "../components/ProductList";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();

  const [product, setProduct] =
    useState<Product | undefined>(undefined);

  const [relatedProducts, setRelatedProducts] =
    useState<Product[]>([]);

  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    setQuantity(1);
    setError("");

    getProducts()
      .then((products) => {
        if (cancelled) return;

        const currentProduct = products.find(
          (p) => p.id === Number(id)
        );

        setProduct(currentProduct);

        if (currentProduct) {
          const related = products
            .filter(
              (p) =>
                p.category === currentProduct.category &&
                p.id !== currentProduct.id
            )
            .slice(0, 3);

          setRelatedProducts(related);
        } else {
          setRelatedProducts([]);
        }
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <p className="container status">
        Đang tải...
      </p>
    );
  }

  if (error) {
    return (
      <p className="container status error">
        {error}
      </p>
    );
  }

  if (!product) {
    return (
      <div className="container status">
        <p>Không tìm thấy sản phẩm.</p>
        <Link to="/">← Về trang chủ</Link>
      </div>
    );
  }

  const validQuantity =
    Number.isInteger(quantity) &&
    quantity >= 1 &&
    quantity <= product.stock;

  const handleBuy = () => {
    if (!validQuantity) return;

    add(product, quantity);
    navigate("/cart");
  };

  return (
    <>
      <div className="container detail">
        <img src={product.image} alt={product.name} />

        <div className="detail-info">

          <Link
            className="category-link"
            to={`/category/${encodeURIComponent(product.category)}`}
          >
            {product.category}
          </Link>

          <h1>{product.name}</h1>

          <p className="product-price detail-price">
            {formatPrice(product.price)}
          </p>

          <p>{product.description}</p>

          <p>Còn lại: {product.stock} sản phẩm</p>

          {product.stock > 0 ? (
            <div className="detail-actions">
              <input
                type="number"
                min={1}
                max={product.stock}
                value={quantity}
                onChange={(e) =>
                  setQuantity(Number(e.target.value))
                }
              />

              <button
                className="btn"
                disabled={!validQuantity}
                onClick={handleBuy}
              >
                Mua ngay
              </button>
            </div>
          ) : (
            <span className="badge-out">
              Hết hàng
            </span>
          )}
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className="related-products">
          <ProductList
            title="Sản phẩm tương tự"
            items={relatedProducts}
          />
        </div>
      )}
    </>
  );
}