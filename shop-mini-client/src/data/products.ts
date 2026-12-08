
export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  description?: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Bạch Tuộc",
    category: "Sinh vật",
    price: 150000,
    stock: 10,
    image: "https://images.unsplash.com/photo-1545670723-196ed0954986?w=500",
    description: "Sinh vật biển độc đáo"
  },
  {
    id: 2,
    name: "Cá bác sĩ Panda",
    category: "Sinh vật",
    price: 420000,
    stock: 3,
    image: "https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=500",
    description: "Cá cảnh đẹp, dễ chăm sóc"
  },
  {
    id: 3,
    name: "Cá bút chì",
    category: "Sinh vật",
    price: 690000,
    stock: 5,
    image: "https://images.unsplash.com/photo-1524704654690-b56c05c78a00?w=500",
    description: "Cá cảnh trang trí hồ"
  },
  {
    id: 4,
    name: "Đèn chiếu sáng",
    category: "Thiết bị",
    price: 185000,
    stock: 8,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
    description: "Đèn chiếu sáng hồ cá"
  },
  {
    id: 5,
    name: "Đèn chiếu sáng 2",
    category: "Thiết bị",
    price: 350000,
    stock: 6,
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=500",
    description: "Thiết bị chiếu sáng chuyên dụng"
  },
  {
    id: 6,
    name: "Đồ hút",
    category: "Thiết bị",
    price: 245000,
    stock: 0,
    image: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=500",
    description: "Thiết bị vệ sinh hồ cá"
  }
];
        