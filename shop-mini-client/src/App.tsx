
import { useMemo, useState } from "react";

import { products } from "./data/products";

import {
  addToCart,
  removeFromCart,
  updateQuantity,
  countItems,
  calcTotal,
  type CartItem
} from "./utils/cart";

import {
  filterProducts,
  getCategories,
  searchByPriceRange
} from "./utils/product";

import { formatPrice } from "./utils/format";

import Header from "./components/Header";
import Banner from "./components/Banner";
import CategoryList from "./components/CategoryList";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [category, setCategory] = useState("Tất cả");
  const [keyword, setKeyword] = useState("");

  const categories = getCategories(products);

  const filteredProducts = useMemo(
    () => filterProducts(products, keyword, category),
    [keyword, category]
  );

  const featuredProducts = products.slice(0, 4);

  const cheapProducts = searchByPriceRange(
    products,
    0,
    300000
  );

  const livingProducts = products.filter(
    (product) => product.category === "Sinh vật"
  );

  const lowStockProducts = products.filter(
    (product) => product.stock > 0 && product.stock <= 3
  );

  function handleAddToCart(product: (typeof products)[number]) {
    setCart((oldCart) => addToCart(oldCart, product));
    alert("Đã thêm sản phẩm vào giỏ hàng!");
  }

  function handleUpdateQuantity(id: number, quantity: number) {
    setCart((oldCart) =>
      updateQuantity(oldCart, id, quantity)
    );
  }

  function handleRemove(id: number) {
    setCart((oldCart) =>
      removeFromCart(oldCart, id)
    );
  }

  function renderSection(
    title: string,
    items: typeof products
  ) {
    return (
      <section className="content-section">
        <h2>{title}</h2>
        <ProductList
          products={items}
          onAdd={handleAddToCart}
        />
      </section>
    );
  }

  return (
    <>
      <Header cartCount={countItems(cart)} />

      <main id="home" className="container">
        <Banner
          onShopNow={() =>
            document.getElementById("products")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        />

        <section className="content-section">
          <h2>Danh mục sản phẩm</h2>

          <CategoryList
            categories={categories}
            activeCategory={category}
            onSelect={setCategory}
          />
        </section>

        <section className="content-section" id="products">
          <h2>Tìm kiếm sản phẩm</h2>

          <input
            className="search-input"
            type="text"
            placeholder="Nhập tên sản phẩm..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />

          <h2>Sản phẩm theo danh mục</h2>

          <ProductList
            products={filteredProducts}
            onAdd={handleAddToCart}
          />
        </section>

        {renderSection("Sản phẩm nổi bật", featuredProducts)}

        {renderSection("Giá dưới 300.000 đ", cheapProducts)}

        {renderSection("Danh sách sinh vật", livingProducts)}

        {renderSection("Sản phẩm sắp hết hàng", lowStockProducts)}

        <section className="cart-section" id="cart">
          <h2>Giỏ hàng của bạn</h2>

          {cart.length === 0 ? (
            <p>Giỏ hàng đang trống.</p>
          ) : (
            <>
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <span>
                    {item.name} - {formatPrice(item.price)}
                  </span>

                  <div className="quantity-control">
                    <button
                      onClick={() =>
                        handleUpdateQuantity(
                          item.id,
                          item.quantity - 1
                        )
                      }
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      disabled={item.quantity >= item.stock}
                      onClick={() =>
                        handleUpdateQuantity(
                          item.id,
                          item.quantity + 1
                        )
                      }
                    >
                      +
                    </button>

                    <button
                      className="remove-btn"
                      onClick={() => handleRemove(item.id)}
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              ))}

              <h3>
                Tổng tiền: {formatPrice(calcTotal(cart))}
              </h3>
            </>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;
