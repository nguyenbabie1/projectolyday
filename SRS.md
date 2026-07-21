taịị# SRS — System Requirements Specification
## Hệ thống quản lý bán hàng CSOMS (Coffee Shop Order Management System)

Phiên bản: 1.0  
Ngày cập nhật: 2026-07-14

---

## 1. Giới thiệu

CSOMS là hệ thống quản lý bán hàng cho chuỗi cửa hàng cà phê, hỗ trợ:
- Khách hàng đặt món online
- Nhân viên POS bán hàng tại quầy
- Quản trị viên quản lý sản phẩm, đơn hàng, khuyến mãi, báo cáo

---

## 2. Tài khoản mặc định (Seed Users)

> Các tài khoản dưới đây được tạo tự động bởi `DataSeeder` khi backend khởi động lần đầu.
> Mật khẩu đã được hash bằng BCrypt(10). Vui lòng **đổi mật khẩu ngay** sau khi đăng nhập lần đầu trong môi trường production.

### 2.1. Quản trị viên (ADMIN)

| Trường | Giá trị |
|---|---|
| Username | `admin` |
| Password | `admin123` |
| Họ tên | System Admin |
| Email | admin@csoms.local |
| Số điện thoại | 0900000001 |
| Quyền | Toàn quyền quản trị hệ thống |
| Truy cập | `/admin` |

### 2.2. Nhân viên bán hàng (STAFF)

| Trường | Giá trị |
|---|---|
| Username | `staff` |
| Password | `staff123` |
| Họ tên | Counter Staff |
| Email | staff@csoms.local |
| Số điện thoại | 0900000002 |
| Quyền | POS bán hàng, xem đơn POS |
| Truy cập | `/pos` |

### 2.3. Khách hàng mẫu (CUSTOMER)

| Trường | Giá trị |
|---|---|
| Username | `customer` |
| Password | `customer123` |
| Họ tên | Nguyen Van A |
| Email | customer@csoms.local |
| Số điện thoại | 0900000003 |
| Quyền | Đặt món, xem lịch sử đơn hàng của tôi |
| Truy cập | `/` |

---

## 3. Luồng nghiệp vụ chính

### 3.1. Khách hàng
1. Đăng ký / Đăng nhập
2. Xem menu, chọn sản phẩm, size, topping
3. Thêm vào giỏ hoặc "Mua ngay"
4. Thanh toán (chọn: Tại quán / Mang đi / Giao tận nơi)
5. Theo dõi đơn ở "Đơn hàng của tôi" → có thể hủy đơn khi `PENDING` / `CONFIRMED`

### 3.2. Nhân viên POS
1. Đăng nhập
2. Bán hàng trực tiếp tại quầy (`/pos`)
3. Xem danh sách đơn POS (`/pos/orders`)

### 3.3. Quản trị viên
1. Đăng nhập
2. Quản lý sản phẩm, danh mục, size, topping
3. Quản lý khuyến mãi
4. Quản lý nhân viên, khách hàng
5. Quản lý kho (Inventory)
6. Xem báo cáo doanh thu

---

## 4. Phân quyền (Role-based)

| Endpoint | CUSTOMER | STAFF | ADMIN |
|---|:---:|:---:|:---:|
| `/api/v1/auth/**` | ✓ | ✓ | ✓ |
| `/api/v1/products/**` (GET) | ✓ | ✓ | ✓ |
| `/api/v1/categories/**` (GET) | ✓ | ✓ | ✓ |
| `/api/v1/sizes/**` (GET) | ✓ | ✓ | ✓ |
| `/api/v1/toppings/**` (GET) | ✓ | ✓ | ✓ |
| `/api/v1/promotions/validate` | ✓ | ✓ | ✓ |
| `/api/v1/orders` (POST) | ✓ | ✓ | ✓ |
| `/api/v1/orders/me` | ✓ | ✓ | ✓ |
| `/api/v1/orders/{id}/cancel` | ✓ | ✓ | ✓ |
| `/api/v1/users/me` | ✓ | ✓ | ✓ |
| `/api/v1/users/me/password` | ✓ | ✓ | ✓ |
| `/api/v1/pos/**` | ✗ | ✓ | ✓ |
| `/api/v1/admin/**` | ✗ | ✗ | ✓ |

---

## 5. Cấu hình hệ thống

| Thành phần | Giá trị |
|---|---|
| Backend port | 8080 |
| Database | MySQL `csoms_db` (auto-create) |
| DB user | `root` |
| DB password | `30063008` |
| JWT expiration | 86400000 ms (24h) |
| Frontend origin | http://localhost:5173 |

---

## 6. Lệnh khởi động

### Backend
```bash
cd backend
./mvnw spring-boot:run
```

### Frontend
```bash
cd frontend/frontend
npm install
npm run dev
```

---

## 7. Test cases tham khảo

| # | Kịch bản | Bước | Kết quả mong đợi |
|---|---|---|---|
| 1 | Đăng ký | Vào `/register`, nhập username/password, bấm "Đăng ký" | Chuyển sang `/login` |
| 2 | Validate đăng ký | Bỏ trống username, bấm "Đăng ký" | Hiển thị lỗi "Tên đăng nhập không được để trống" |
| 3 | Đăng nhập admin | `/login` → `admin` / `admin123` | Vào `/admin` |
| 4 | Đăng nhập staff | `/login` → `staff` / `staff123` | Vào `/pos` |
| 5 | Đăng nhập customer | `/login` → `customer` / `customer123` | Vào `/` |
| 6 | Mua ngay | Trang menu, bấm "Mua ngay" ở card sản phẩm | Thêm vào giỏ và chuyển sang `/checkout` |
| 7 | Hủy đơn | "Đơn của tôi" → bấm "Hủy đơn" ở đơn `PENDING` | Modal xác nhận → bấm "Hủy đơn" → đơn chuyển `CANCELLED` |
| 8 | Sắp xếp đơn | Mở "Đơn của tôi" | Đơn mới nhất hiển thị ở trên cùng |
| 9 | Đăng xuất | Header → bấm icon LogOut | Modal xác nhận → bấm "Đăng xuất" → về `/login` |
| 10 | Sửa hồ sơ | `/profile` → bấm "Sửa" → đổi họ tên → bấm "Lưu" | Thông báo cập nhật thành công |
| 11 | Đổi mật khẩu | `/profile` → bấm "Đổi mật khẩu" → nhập đủ → bấm "Đổi mật khẩu" | Thông báo đổi thành công |

---

## 8. Ghi chú bảo mật

- **ĐỔI MẬT KHẨU MẶC ĐỊNH** trước khi triển khai production
- Không commit file này kèm theo mật khẩu thật lên git public
- JWT secret cần đổi trong `application.yml`: `app.security.jwt.secret`
- DB password nên đặt vào biến môi trường, không hardcode

---

## 9. Link truy cập nhanh

> Lưu ý: Backend phải chạy ở cổng `8080`, Frontend ở cổng `5173`.

### 9.1. Frontend (Web UI)

| Vai trò | Mô tả | Link truy cập |
|---|---|---|
| Khách (chưa đăng nhập) | Trang chủ & menu | http://localhost:5173/ |
| Khách (chưa đăng nhập) | Xem menu & đặt món | http://localhost:5173/menu |
| Tất cả | Đăng nhập | http://localhost:5173/login |
| Tất cả | Đăng ký tài khoản mới | http://localhost:5173/register |
| Khách | Giỏ hàng | http://localhost:5173/cart |
| Khách | Thanh toán | http://localhost:5173/checkout |
| Khách | Đơn hàng của tôi | http://localhost:5173/orders |
| Khách | Hồ sơ cá nhân | http://localhost:5173/profile |
| Staff | Bán hàng tại quầy (POS) | http://localhost:5173/pos |
| Staff | Quản lý đơn POS (nhận / duyệt đơn) | http://localhost:5173/pos/orders |
| Admin | Trang quản trị | http://localhost:5173/admin |

### 9.2. Backend API (REST)

| Nhóm | Endpoint gốc | Mô tả |
|---|---|---|
| Auth | http://localhost:8080/api/v1/auth | Đăng ký / đăng nhập / refresh |
| Products | http://localhost:8080/api/v1/products | CRUD sản phẩm |
| Categories | http://localhost:8080/api/v1/categories | Danh mục sản phẩm |
| Sizes | http://localhost:8080/api/v1/sizes | Size (S/M/L…) |
| Toppings | http://localhost:8080/api/v1/toppings | Topping |
| Promotions | http://localhost:8080/api/v1/promotions | Khuyến mãi |
| Orders (customer) | http://localhost:8080/api/v1/orders | Đặt hàng / xem / hủy đơn của tôi |
| POS (staff) | http://localhost:8080/api/v1/pos | Bán hàng tại quầy, nhận & duyệt đơn |
| Admin | http://localhost:8080/api/v1/admin | Quản trị hệ thống (sản phẩm, danh mục, size, topping, khách hàng…) |
| Users | http://localhost:8080/api/v1/users | Hồ sơ cá nhân, đổi mật khẩu |
| Reports (admin) | http://localhost:8080/api/v1/admin/reports | Báo cáo doanh thu (admin) |
| Payments | http://localhost:8080/api/v1/payments | Thanh toán |
| Uploads | http://localhost:8080/api/v1/uploads | Upload hình ảnh |
| Swagger UI | http://localhost:8080/swagger-ui.html | Tài liệu API trực quan |

---

## 10. Ghi chú phát triển

thêm tất cả validate thông báo đỏ vào những ô input 
hiển thị hình ảnh sản phẩm ở giỏ hàng 