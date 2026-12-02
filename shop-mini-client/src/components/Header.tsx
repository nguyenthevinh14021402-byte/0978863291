
interface HeaderProps {
  cartCount: number;
}

function Header({ cartCount }: HeaderProps) {
  return (
    <header className="header">
      <div className="logo">ShopMini</div>

      <nav>
        <a href="#home">Trang chủ</a>
        <a href="#products">Sản phẩm</a>
        <a href="#footer">Giới thiệu</a>
      </nav>

      <a href="#cart" className="cart-link">
        🛒 Giỏ hàng ({cartCount})
      </a>
    </header>
  );
}

export default Header;
