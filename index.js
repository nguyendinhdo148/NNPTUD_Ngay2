// ================== CÂU 1 ==================
// Constructor function Product
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}

// ================== CÂU 2 ==================
// Danh sách sản phẩm (ít nhất 6 sản phẩm, >= 2 danh mục)
const products = [
  new Product(1, "iPhone 15 Pro", 32000000, 5, "Phone", true),
  new Product(2, "Samsung Galaxy S24", 28000000, 0, "Phone", true),
  new Product(3, "MacBook Pro M3", 45000000, 3, "Laptop", true),
  new Product(4, "Dell XPS 13", 35000000, 2, "Laptop", false),
  new Product(5, "AirPods Pro", 6000000, 10, "Accessories", true),
  new Product(6, "Magic Mouse", 2500000, 0, "Accessories", true),
];

// ================== CÂU 3 ==================
// Tạo mảng mới chỉ chứa name và price
const productNamesPrices = products.map(p => ({
  name: p.name,
  price: p.price,
}));
console.log("Câu 3:", productNamesPrices);

// ================== CÂU 4 ==================
// Lọc sản phẩm còn hàng trong kho (quantity > 0)
const inStockProducts = products.filter(p => p.quantity > 0);
console.log("Câu 4:", inStockProducts);

// ================== CÂU 5 ==================
// Kiểm tra có ít nhất 1 sản phẩm giá trên 30.000.000 hay không
const hasExpensiveProduct = products.some(p => p.price > 30000000);
console.log("Câu 5:", hasExpensiveProduct);

// ================== CÂU 6 ==================
// Kiểm tra tất cả sản phẩm danh mục "Accessories" có đang bán hay không
const allAccessoriesAvailable = products
  .filter(p => p.category === "Accessories")
  .every(p => p.isAvailable === true);
console.log("Câu 6:", allAccessoriesAvailable);

// ================== CÂU 7 ==================
// Tính tổng giá trị kho hàng (price * quantity)
const totalInventoryValue = products.reduce(
  (total, p) => total + p.price * p.quantity,
  0
);
console.log("Câu 7:", totalInventoryValue);

// ================== CÂU 8 ==================
// Dùng for...of duyệt mảng và in: Tên – Danh mục – Trạng thái
for (const p of products) {
  const status = p.isAvailable ? "Đang bán" : "Ngừng bán";
  console.log(`Câu 8: ${p.name} - ${p.category} - ${status}`);
}

// ================== CÂU 9 ==================
// Dùng for...in in tên thuộc tính và giá trị tương ứng (ví dụ 1 sản phẩm)
for (const key in products[0]) {
  console.log(`Câu 9: ${key} = ${products[0][key]}`);
}

// ================== CÂU 10 ==================
// Lấy danh sách tên các sản phẩm đang bán và còn hàng
const sellingAndInStockNames = products
  .filter(p => p.isAvailable && p.quantity > 0)
  .map(p => p.name);
console.log("Câu 10:", sellingAndInStockNames);
