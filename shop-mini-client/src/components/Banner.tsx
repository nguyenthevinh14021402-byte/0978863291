interface BannerProps {
  onShopNow: () => void;
}

function Banner({ onShopNow }: BannerProps) {
  return (
    <section className="banner">
      <h2>Khuyến mãi đặc biệt!</h2>
      <p>Mua sắm ngay hôm nay.</p>
      <button onClick={onShopNow}>
        Mua ngay
      </button>
    </section>
  );
}

export default Banner;