
console.log("=== 1. LET / CONST ===");

let quantity = 1;
const shopName = "ShopMini";

quantity++;

console.log(`Chào mừng đến ${shopName}! Lượt xem: ${quantity}`);

console.log("\n=== 2. ARROW FUNCTION ===");

const calculateDiscount = (price: number, discount: number) =>
  price - discount;

console.log("Giá sau giảm:", calculateDiscount(180000, 30000));

console.log("\n=== 3. TEMPLATE STRING ===");

const product = "Áo thun";
const price = 150000;

console.log(`${product} ${price} mới`);

console.log("\n=== 4. DESTRUCTURING ===");

const oldPrice = 150000;
const newPrice = 120000;

console.log(`${oldPrice} -> ${newPrice}`);

console.log("\n=== 5. SPREAD ===");

const tags = ["mới", "hot", "giảm giá"];
const newTags = [...tags];

console.log(newTags);

console.log("\n=== 6. MAP / REDUCE ===");

const numbers = [1, 2, 3, 4];

console.log("Tổng:", numbers.reduce((a, b) => a + b, 0));

console.log("\n=== 7. FILTER ===");

const prices = [150000, 185000, 420000, 690000];

const result = {
  vnd: prices.map(p => p.toLocaleString("vi-VN") + " đ"),
  cheap: prices.filter(p => p <= 185000),
  firstExpensive: prices.find(p => p > 300000),
  total: prices.reduce((sum, p) => sum + p, 0)
};

console.log(result);

console.log("\n=== 8. OPTIONAL CHAINING ===");

const user = {
  name: "Nguyen Van A",
  address: {
    city: "Binh Duong"
  }
};

console.log(user.address?.city ?? "Chưa có địa chỉ");

console.log("\n=== 9. ASYNC / AWAIT ===");

async function loadProducts() {
  console.log("Đang tải sản phẩm...");

  const data = await Promise.resolve([
    "Áo thun",
    "Quần jean"
  ]);

  console.log("Đã tải:", data);
}

loadProducts();
