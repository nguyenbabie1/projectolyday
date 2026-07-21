# TÀI LIỆU ĐẶC TẢ YÊU CẦU PHẦN MỀM

## HỆ THỐNG ĐẶT CÀ PHÊ VÀ QUẢN LÝ BÁN HÀNG

**Coffee Shop Ordering and Sales Management System (CSOMS)**

> Phiên bản Markdown độc lập, các sơ đồ được biểu diễn bằng Mermaid.

| **DỰ ÁN**           | Ứng dụng đặt cà phê, bán hàng POS và quản trị cửa hàng |
|---------------------|--------------------------------------------------------|
| **Người thực hiện** | Đoàn Trung Nguyên                                      |
| **Ngày ban hành**   | 12/07/2026                                             |
| **Mã tài liệu**     | SRS-CSOMS-1.0                                          |
| **Phiên bản**       | 1.0                                                    |

*Hà Nội, tháng 07 năm 2026*

# KIỂM SOÁT TÀI LIỆU

## Trạng thái tài liệu

| **Thuộc tính**      | **Thông tin**                  |
|---------------------|--------------------------------|
| Trạng thái tài liệu | DRAFT - Sẵn sàng review        |
| Người viết          | Đoàn Trung Nguyên              |
| Người review        | Giảng viên / Trưởng nhóm dự án |
| Người phê duyệt     | Chủ dự án / Đại diện cửa hàng  |
| QA                  | Nhóm kiểm thử                  |
| Phiên bản           | 1.0                            |
| Ngày phát hành      | 12/07/2026                     |

## Thông tin kiểm soát

| **Ngày**   | **Người lập**     | **Người kiểm tra / Kết quả** | **Người phê duyệt / Kết quả** |
|------------|-------------------|------------------------------|-------------------------------|
| 12/07/2026 | Đoàn Trung Nguyên | Chờ review                   | Chờ phê duyệt                 |

## Thông tin lịch sử

| **Ngày**   | **Người thực hiện** | **Phiên bản** | **Nội dung**                                                                             |
|------------|---------------------|---------------|------------------------------------------------------------------------------------------|
| 12/07/2026 | Đoàn Trung Nguyên   | 0.1           | Khởi tạo tài liệu theo mẫu SRS.                                                          |
| 12/07/2026 | Đoàn Trung Nguyên   | 1.0           | Hoàn thiện phạm vi, kiến trúc, chức năng, phân quyền, use case và yêu cầu phi chức năng. |

## Tài liệu liên quan, tham khảo

| **Ngày**   | **Tên tài liệu**                                | **Nguồn**                         |
|------------|-------------------------------------------------|-----------------------------------|
| 12/07/2026 | Template tài liệu đặc tả nghiệp vụ              | Mẫu do người dùng cung cấp        |
| 12/07/2026 | Yêu cầu hệ thống đặt cà phê và quản lý bán hàng | Mô tả nghiệp vụ dự án             |
| 12/07/2026 | Tài liệu kỹ thuật ReactJS và Spring Boot        | Tài liệu chính thức của công nghệ |

# MỤC LỤC

| **Nội dung**                               | **Trang** |
|--------------------------------------------|-----------|
| PHẦN 1: GIỚI THIỆU                         |           |
| 1.1 Mục đích tài liệu                      |           |
| 1.2 Phạm vi tài liệu                       |           |
| 1.3 Tổng quan ứng dụng                     |           |
| 1.4 Kiến trúc và công nghệ sử dụng         |           |
| 1.5 Thuật ngữ viết tắt                     |           |
| PHẦN 2: YÊU CẦU TỔNG THỂ                   |           |
| 2.1 Tác nhân và đối tượng chính            |           |
| 2.2 Sơ đồ quan hệ đối tượng                |           |
| 2.3 Sơ đồ Use Case                         |           |
| 2.4 Sơ đồ luồng tổng thể                   |           |
| 2.5 Sơ đồ chuyển trạng thái                |           |
| 2.6 Phân quyền                             |           |
| 2.7 Site Map                               |           |
| 2.8 Yêu cầu phi chức năng                  |           |
| 2.9 Quy tắc kiến trúc và phát triển        |           |
| PHẦN 3: CHỨC NĂNG                          |           |
| 3.1 Danh sách chức năng                    |           |
| 3.2 - 3.13 Đặc tả các Use Case chính       |           |
| PHẦN 4: CÁC COMPONENT, THÔNG BÁO, CẢNH BÁO |           |
| PHẦN 5: LINK ISSUE                         |           |

*Mục lục được tổ chức theo các tiêu đề Markdown trong tài liệu.*

# PHẦN 1: GIỚI THIỆU

## 1.1 Mục đích tài liệu

Tài liệu này mô tả đầy đủ yêu cầu nghiệp vụ, yêu cầu chức năng, yêu cầu phi chức năng, mô hình dữ liệu, phân quyền và kiến trúc kỹ thuật của Hệ thống đặt cà phê và quản lý bán hàng. Tài liệu là căn cứ thống nhất giữa chủ cửa hàng, nhóm phân tích, lập trình viên Frontend, lập trình viên Backend và nhóm kiểm thử trong suốt vòng đời phát triển sản phẩm.

- Chuẩn hóa phạm vi và mục tiêu của dự án.
- Xác định rõ quyền hạn của Khách hàng, Nhân viên bán hàng và Admin.
- Làm cơ sở thiết kế giao diện ReactJS và REST API Spring Boot.
- Làm căn cứ xây dựng test case, nghiệm thu và quản lý thay đổi.

## 1.2 Phạm vi tài liệu

Hệ thống phục vụ một cửa hàng hoặc chuỗi cửa hàng cà phê quy mô nhỏ và vừa. Phiên bản 1.0 tập trung vào ba khu vực sử dụng chính: ứng dụng đặt hàng cho khách, màn hình bán hàng POS cho nhân viên và trang quản trị cho Admin.

| **Trong phạm vi**                                                        | **Ngoài phạm vi phiên bản 1.0**                    |
|--------------------------------------------------------------------------|----------------------------------------------------|
| Đăng ký/đăng nhập, xem menu, giỏ hàng, đặt hàng và theo dõi đơn.         | Tối ưu tuyến giao hàng theo bản đồ thời gian thực. |
| Tạo đơn tại quầy, thanh toán, in hóa đơn, xử lý trạng thái đơn.          | Tích hợp đầy đủ hệ thống kế toán doanh nghiệp.     |
| Quản lý sản phẩm, size, topping, khách hàng, nhân viên, kho, khuyến mãi. | AI gợi ý sản phẩm cá nhân hóa nâng cao.            |
| Dashboard, báo cáo doanh thu và sản phẩm bán chạy.                       | Quản lý nhượng quyền và đối soát đa pháp nhân.     |

## 1.3 Tổng quan ứng dụng

CSOMS số hóa toàn bộ quy trình bán cà phê từ lúc khách hàng chọn món đến khi đơn hoàn thành. Hệ thống hỗ trợ đặt hàng trực tuyến và bán trực tiếp tại quầy, đồng thời cung cấp dữ liệu tập trung cho quản trị cửa hàng.

| **Phân hệ**  | **Mục tiêu**                                                        | **Đối tượng sử dụng** |
|--------------|---------------------------------------------------------------------|-----------------------|
| Customer App | Xem menu, tùy chọn đồ uống, đặt hàng, thanh toán, theo dõi lịch sử. | Khách hàng            |
| Sales/POS    | Tạo đơn nhanh tại quầy, nhận thanh toán, in hóa đơn và xử lý đơn.   | Nhân viên bán hàng    |
| Admin Portal | Quản trị dữ liệu, tài khoản, kho, khuyến mãi và báo cáo.            | Admin                 |

## 1.4 Kiến trúc và công nghệ sử dụng

```mermaid
flowchart TB
    USER[Người dùng trên trình duyệt]

    subgraph FE[Frontend - ReactJS + Vite]
        UI[Tailwind CSS UI]
        ROUTER[React Router]
        STORE[Redux Toolkit]
        AXIOS[Axios API Client]
        UI --> ROUTER
        ROUTER --> STORE
        STORE --> AXIOS
    end

    subgraph BE[Backend - Java Spring Boot]
        SECURITY[Spring Security + JWT]
        CONTROLLER[Spring Web Controller]
        SERVICE[Service / Business Logic]
        MAPPER[MapStruct DTO Mapper]
        REPOSITORY[Spring Data JPA]
        VALIDATION[Bean Validation]
        LOMBOK[Lombok]
        SECURITY --> CONTROLLER
        VALIDATION --> CONTROLLER
        CONTROLLER --> SERVICE
        SERVICE --> MAPPER
        SERVICE --> REPOSITORY
        LOMBOK -. hỗ trợ mã nguồn .-> SERVICE
    end

    DB[(MySQL Database)]
    PAYMENT[Cổng thanh toán]

    USER --> FE
    AXIOS -->|REST API / JSON| SECURITY
    REPOSITORY --> DB
    SERVICE --> PAYMENT
```

*Hình 1. Kiến trúc tổng thể và công nghệ sử dụng*

| **Lớp**            | **Công nghệ**                       | **Vai trò**                                                                      |
|--------------------|-------------------------------------|----------------------------------------------------------------------------------|
| Frontend           | ReactJS, Vite                       | Xây dựng SPA, phát triển nhanh, chia component và tối ưu trải nghiệm người dùng. |
| Giao diện          | Tailwind CSS                        | Thiết kế responsive, thống nhất giao diện Customer/POS/Admin.                    |
| Điều hướng         | React Router                        | Quản lý route công khai, route bảo vệ và route theo vai trò.                     |
| Quản lý trạng thái | Redux Toolkit                       | Quản lý auth, giỏ hàng, sản phẩm, đơn hàng và trạng thái tải/lỗi tập trung.      |
| Backend nền tảng   | Java Spring Boot, Spring Web        | Xây dựng RESTful API và xử lý request/response.                                  |
| Truy cập dữ liệu   | Spring Data JPA                     | Ánh xạ Entity và truy vấn cơ sở dữ liệu.                                         |
| Bảo mật            | Spring Security, JWT Authentication | Xác thực stateless, phân quyền ADMIN/STAFF/CUSTOMER.                             |
| Kiểm tra dữ liệu   | Bean Validation                     | Ràng buộc dữ liệu đầu vào bằng annotation và trả lỗi chuẩn hóa.                  |
| Hỗ trợ mã nguồn    | Lombok, MapStruct                   | Giảm boilerplate và ánh xạ Entity/DTO rõ ràng.                                   |
| Cơ sở dữ liệu      | MySQL                               | Lưu trữ dữ liệu nghiệp vụ có quan hệ và hỗ trợ giao dịch.                        |

## 1.5 Thuật ngữ viết tắt

| **STT** | **Từ viết tắt** | **Diễn giải**                                                          |
|---------|-----------------|------------------------------------------------------------------------|
| 1       | SRS             | Software Requirements Specification - Tài liệu đặc tả yêu cầu phần mềm |
| 2       | CSOMS           | Coffee Shop Ordering and Sales Management System                       |
| 3       | POS             | Point of Sale - Màn hình bán hàng tại quầy                             |
| 4       | SPA             | Single Page Application                                                |
| 5       | API             | Application Programming Interface                                      |
| 6       | JWT             | JSON Web Token                                                         |
| 7       | DTO             | Data Transfer Object                                                   |
| 8       | JPA             | Java Persistence API                                                   |
| 9       | RBAC            | Role-Based Access Control - Phân quyền theo vai trò                    |
| 10      | CRUD            | Create, Read, Update, Delete                                           |
| 11      | ID              | Mã định danh                                                           |
| 12      | HTTP            | Hypertext Transfer Protocol                                            |

# PHẦN 2: YÊU CẦU TỔNG THỂ

## 2.1 Tác nhân và đối tượng chính

| **Tác nhân**       | **Mô tả**                                                            | **Quyền chính**                                                                |
|--------------------|----------------------------------------------------------------------|--------------------------------------------------------------------------------|
| Khách hàng         | Người đặt sản phẩm trực tuyến hoặc được ghi nhận thông tin tại quầy. | Xem menu, đặt hàng, thanh toán, theo dõi/hủy đơn, quản lý hồ sơ cá nhân.       |
| Nhân viên bán hàng | Người vận hành màn hình POS và xử lý đơn trong ca làm việc.          | Tạo đơn, nhận thanh toán, in hóa đơn, cập nhật trạng thái, tra cứu khách hàng. |
| Admin              | Người quản lý toàn bộ cấu hình và dữ liệu cửa hàng.                  | Toàn quyền sản phẩm, tài khoản, đơn, kho, khuyến mãi, báo cáo và phân quyền.   |
| Cổng thanh toán    | Hệ thống bên ngoài xử lý giao dịch không tiền mặt.                   | Nhận yêu cầu thanh toán và phản hồi kết quả giao dịch.                         |

## 2.2 Sơ đồ quan hệ đối tượng

```mermaid
erDiagram
    ROLE ||--o{ USER : assigns
    USER ||--o{ ORDER : creates_or_handles
    CATEGORY ||--o{ PRODUCT : contains
    ORDER ||--|{ ORDER_DETAIL : includes
    PRODUCT ||--o{ ORDER_DETAIL : selected_in
    SIZE ||--o{ ORDER_DETAIL : applies_to
    ORDER_DETAIL ||--o{ ORDER_DETAIL_TOPPING : has
    TOPPING ||--o{ ORDER_DETAIL_TOPPING : selected
    ORDER ||--o{ PAYMENT : paid_by
    PROMOTION ||--o{ ORDER : applied_to
    INGREDIENT ||--o{ INVENTORY_TRANSACTION : records
    USER ||--o{ INVENTORY_TRANSACTION : performs

    ROLE {
        bigint id PK
        string roleName
    }
    USER {
        bigint id PK
        bigint roleId FK
        string username
        string passwordHash
        string fullName
        string email
        string phone
        string status
    }
    CATEGORY {
        bigint id PK
        string name
        string status
    }
    PRODUCT {
        bigint id PK
        bigint categoryId FK
        string name
        decimal basePrice
        string imageUrl
        string status
    }
    SIZE {
        bigint id PK
        string name
        decimal extraPrice
        string status
    }
    TOPPING {
        bigint id PK
        string name
        decimal price
        string status
    }
    ORDER {
        bigint id PK
        bigint customerId FK
        bigint staffId FK
        bigint promotionId FK
        string orderCode
        string orderType
        decimal finalAmount
        string orderStatus
        string paymentStatus
        datetime orderDate
    }
    ORDER_DETAIL {
        bigint id PK
        bigint orderId FK
        bigint productId FK
        bigint sizeId FK
        int quantity
        decimal unitPrice
        decimal totalPrice
    }
    ORDER_DETAIL_TOPPING {
        bigint id PK
        bigint orderDetailId FK
        bigint toppingId FK
        int quantity
        decimal price
    }
    PAYMENT {
        bigint id PK
        bigint orderId FK
        string paymentMethod
        decimal amount
        string transactionCode
        string status
        datetime paymentDate
    }
    PROMOTION {
        bigint id PK
        string code
        string discountType
        decimal discountValue
        datetime startDate
        datetime endDate
        string status
    }
    INGREDIENT {
        bigint id PK
        string name
        string unit
        decimal quantity
        decimal minimumQuantity
        string status
    }
    INVENTORY_TRANSACTION {
        bigint id PK
        bigint ingredientId FK
        bigint staffId FK
        string transactionType
        decimal quantity
        datetime transactionDate
        string note
    }
```

*Hình 2. Sơ đồ quan hệ các đối tượng dữ liệu chính*

Các quan hệ chính: Role 1-N User; Category 1-N Product; Order 1-N OrderDetail; OrderDetail 1-N OrderDetailTopping; Order 1-N Payment; Ingredient 1-N InventoryTransaction. User có thể đóng vai trò khách hàng hoặc nhân viên thông qua Role.

## 2.3 Sơ đồ Use Case

```mermaid
flowchart LR
    CUSTOMER([Khách hàng])
    STAFF([Nhân viên bán hàng])
    ADMIN([Admin])
    GATEWAY([Cổng thanh toán])

    subgraph SYSTEM[CSOMS]
        UC1[Đăng ký / Đăng nhập]
        UC2[Xem menu và chi tiết sản phẩm]
        UC3[Quản lý giỏ hàng]
        UC4[Đặt và thanh toán đơn]
        UC5[Theo dõi / Hủy đơn]
        UC6[Tạo đơn tại quầy POS]
        UC7[In hóa đơn]
        UC8[Cập nhật trạng thái đơn]
        UC9[Quản lý sản phẩm / Topping / Size]
        UC10[Quản lý khách hàng / Nhân viên]
        UC11[Quản lý kho / Khuyến mãi]
        UC12[Xem báo cáo doanh thu]
    end

    CUSTOMER --> UC1
    CUSTOMER --> UC2
    CUSTOMER --> UC3
    CUSTOMER --> UC4
    CUSTOMER --> UC5

    STAFF --> UC1
    STAFF --> UC2
    STAFF --> UC6
    STAFF --> UC7
    STAFF --> UC8

    ADMIN --> UC1
    ADMIN --> UC8
    ADMIN --> UC9
    ADMIN --> UC10
    ADMIN --> UC11
    ADMIN --> UC12

    UC4 --> GATEWAY
    UC6 --> GATEWAY
```

*Hình 3. Sơ đồ Use Case tổng quan*

## 2.4 Sơ đồ luồng tổng thể

```mermaid
flowchart TD
    START([Bắt đầu]) --> CHANNEL{Kênh đặt hàng}
    CHANNEL -->|Trực tuyến| MENU[Xem menu và chọn sản phẩm]
    CHANNEL -->|Tại quầy| POS[Nhân viên tạo đơn POS]
    MENU --> CONFIG[Chọn size, topping, số lượng]
    POS --> CONFIG
    CONFIG --> VALIDATE[Backend kiểm tra sản phẩm, giá và khuyến mãi]
    VALIDATE --> OK{Dữ liệu hợp lệ?}
    OK -->|Không| ERROR[Trả lỗi để người dùng điều chỉnh]
    ERROR --> CONFIG
    OK -->|Có| CREATE[Tạo đơn trạng thái PENDING]
    CREATE --> PAY{Phương thức thanh toán}
    PAY -->|Tiền mặt tại quầy| CONFIRM[Xác nhận thanh toán]
    PAY -->|Không tiền mặt| GATEWAY[Gửi yêu cầu tới cổng thanh toán]
    GATEWAY --> RESULT{Thanh toán thành công?}
    RESULT -->|Không| FAILED[Cập nhật PAYMENT_FAILED]
    RESULT -->|Có| CONFIRM
    CONFIRM --> PROCESS[Xác nhận và pha chế đơn]
    PROCESS --> READY[Đơn sẵn sàng]
    READY --> DELIVERY{Loại nhận đơn}
    DELIVERY -->|Tại quầy| COMPLETE[Hoàn thành]
    DELIVERY -->|Giao hàng| SHIPPING[Đang giao]
    SHIPPING --> COMPLETE
    COMPLETE --> END([Kết thúc])
```

*Hình 4. Luồng tạo và xử lý đơn hàng tổng thể*

## 2.5 Sơ đồ chuyển trạng thái

```mermaid
stateDiagram-v2
    [*] --> PENDING
    PENDING --> CONFIRMED: Xác nhận đơn
    PENDING --> CANCELLED: Hủy hợp lệ
    PENDING --> PAYMENT_FAILED: Thanh toán lỗi
    PAYMENT_FAILED --> PENDING: Thử thanh toán lại
    PAYMENT_FAILED --> CANCELLED: Hủy đơn
    CONFIRMED --> PREPARING: Bắt đầu pha chế
    CONFIRMED --> CANCELLED: Hủy theo quyền
    PREPARING --> READY: Pha chế xong
    READY --> SHIPPING: Đơn giao hàng
    READY --> COMPLETED: Khách nhận tại quầy
    SHIPPING --> COMPLETED: Giao thành công
    COMPLETED --> [*]
    CANCELLED --> [*]
```

*Hình 5. Sơ đồ chuyển trạng thái đơn hàng*

| **Trạng thái** | **Mô tả**                                           | **Được chuyển sang**                 |
|----------------|-----------------------------------------------------|--------------------------------------|
| PENDING        | Đơn vừa được tạo, chờ nhân viên xác nhận.           | CONFIRMED, CANCELLED, PAYMENT_FAILED |
| CONFIRMED      | Đơn hợp lệ và đã được cửa hàng tiếp nhận.           | PREPARING, CANCELLED                 |
| PREPARING      | Đồ uống đang được pha chế.                          | READY                                |
| READY          | Đơn sẵn sàng nhận tại quầy hoặc bàn giao giao hàng. | SHIPPING, COMPLETED                  |
| SHIPPING       | Đơn đang được giao cho khách.                       | COMPLETED                            |
| COMPLETED      | Đơn kết thúc thành công.                            | Không chuyển tiếp                    |
| CANCELLED      | Đơn đã hủy theo quy định.                           | Không chuyển tiếp                    |
| PAYMENT_FAILED | Giao dịch thanh toán không thành công.              | PENDING hoặc CANCELLED               |

## 2.6 Phân quyền

### 2.6.1 Phân quyền chức năng

| **Chức năng**                 | **Khách hàng**     | **Nhân viên**              | **Admin**     |
|-------------------------------|--------------------|----------------------------|---------------|
| Đăng nhập/đăng xuất           | Có                 | Có                         | Có            |
| Xem menu và sản phẩm          | Có                 | Có                         | Có            |
| Tạo đơn trực tuyến            | Có                 | Không                      | Có khi hỗ trợ |
| Tạo đơn POS                   | Không              | Có                         | Có            |
| Thanh toán                    | Có                 | Có                         | Có            |
| Theo dõi lịch sử đơn cá nhân  | Có                 | Không                      | Có            |
| Xử lý trạng thái đơn          | Không              | Có                         | Có            |
| Quản lý sản phẩm/size/topping | Không              | Chỉ xem                    | Có            |
| Quản lý khách hàng            | Chỉ hồ sơ của mình | Tra cứu                    | Có            |
| Quản lý nhân viên/tài khoản   | Không              | Không                      | Có            |
| Quản lý kho/khuyến mãi        | Không              | Tra cứu cần thiết          | Có            |
| Xem báo cáo doanh thu         | Không              | Theo ca nếu được cấp quyền | Có            |

### 2.6.2 Phân quyền dữ liệu

- Khách hàng chỉ được xem và cập nhật hồ sơ, đơn hàng, thanh toán thuộc chính tài khoản của mình.
- Nhân viên được xem dữ liệu đơn cần xử lý và thông tin khách hàng tối thiểu phục vụ bán hàng; không được xem mật khẩu hoặc dữ liệu quản trị nhạy cảm.
- Admin được truy cập dữ liệu toàn hệ thống theo phạm vi cửa hàng được gán.
- Mọi API riêng tư phải kiểm tra JWT, trạng thái tài khoản và vai trò trước khi thực thi.
- Mật khẩu chỉ lưu dạng hash; không trả password hoặc passwordHash trong response DTO.

## 2.7 Site Map

```mermaid
flowchart TB
    ROOT[CSOMS]

    ROOT --> PUBLIC[Khu vực công khai]
    PUBLIC --> HOME[Trang chủ]
    PUBLIC --> MENU[Menu]
    PUBLIC --> DETAIL[Chi tiết sản phẩm]
    PUBLIC --> LOGIN[Đăng nhập / Đăng ký]

    ROOT --> CUSTOMER[Khu vực khách hàng]
    CUSTOMER --> CART[Giỏ hàng]
    CUSTOMER --> CHECKOUT[Thanh toán]
    CUSTOMER --> ORDERS[Đơn hàng của tôi]
    CUSTOMER --> PROFILE[Hồ sơ cá nhân]

    ROOT --> POS[Khu vực bán hàng POS]
    POS --> CREATE_ORDER[Tạo đơn tại quầy]
    POS --> POS_ORDERS[Quản lý đơn]
    POS --> POS_PAYMENT[Thanh toán / In hóa đơn]

    ROOT --> ADMIN[Khu vực Admin]
    ADMIN --> DASHBOARD[Dashboard]
    ADMIN --> PRODUCTS[Quản lý sản phẩm]
    ADMIN --> USERS[Khách hàng / Nhân viên]
    ADMIN --> INVENTORY[Kho nguyên liệu]
    ADMIN --> PROMOTIONS[Khuyến mãi]
    ADMIN --> REPORTS[Báo cáo]
```

*Hình 6. Site Map các khu vực chức năng*

| **Khu vực** | **Route đề xuất**                                                                      | **Trang chính**                                        |
|-------------|----------------------------------------------------------------------------------------|--------------------------------------------------------|
| Công khai   | /; /menu; /products/:id; /login; /register                                             | Trang chủ, menu, chi tiết sản phẩm, đăng nhập, đăng ký |
| Khách hàng  | /cart; /checkout; /orders; /orders/:id; /profile                                       | Giỏ hàng, thanh toán, lịch sử/theo dõi đơn, hồ sơ      |
| POS         | /pos; /pos/orders; /pos/payments                                                       | Tạo đơn tại quầy, danh sách đơn, thanh toán/in hóa đơn |
| Admin       | /admin; /admin/products; /admin/orders; /admin/users; /admin/inventory; /admin/reports | Dashboard và các trang quản trị                        |

## 2.8 Yêu cầu phi chức năng

| **Mã** | **Nhóm**         | **Yêu cầu**                                                                                                      |
|--------|------------------|------------------------------------------------------------------------------------------------------------------|
| NFR-01 | Hiệu năng        | 95% API thông thường phản hồi dưới 2 giây trong tải dự kiến; danh sách lớn phải phân trang.                      |
| NFR-02 | Bảo mật          | Sử dụng HTTPS khi triển khai; JWT có thời hạn; mật khẩu hash BCrypt; phân quyền RBAC.                            |
| NFR-03 | Tin cậy          | Tạo đơn, thanh toán và cập nhật kho phải sử dụng transaction để tránh dữ liệu dở dang.                           |
| NFR-04 | Khả dụng         | Giao diện responsive trên desktop, tablet và điện thoại; POS ưu tiên thao tác nhanh.                             |
| NFR-05 | Dễ dùng          | Thông báo lỗi rõ ràng, form có validation tại client và server, không mất dữ liệu nhập khi lỗi có thể khôi phục. |
| NFR-06 | Bảo trì          | Backend chia Controller-Service-Repository; dùng DTO/MapStruct; Frontend chia module và reusable component.      |
| NFR-07 | Khả năng mở rộng | Cho phép thêm phương thức thanh toán, loại khuyến mãi và trạng thái mà không sửa nhiều module không liên quan.   |
| NFR-08 | Ghi log          | Ghi log lỗi, đăng nhập, thay đổi trạng thái đơn và thao tác quản trị quan trọng.                                 |
| NFR-09 | Sao lưu          | Cơ sở dữ liệu được sao lưu định kỳ; có phương án khôi phục khi lỗi.                                              |
| NFR-10 | Tương thích      | Hỗ trợ phiên bản mới của Chrome, Edge và Firefox.                                                                |

## 2.9 Quy tắc kiến trúc và phát triển

| **Thành phần**      | **Quy tắc**                                                                                                                    |
|---------------------|--------------------------------------------------------------------------------------------------------------------------------|
| ReactJS             | Dùng functional component và hooks; không gọi API trực tiếp rải rác trong UI; tách service/API client.                         |
| Redux Toolkit       | Tách slice theo auth, cart, product, order, admin; xử lý loading/error thống nhất; không lưu dữ liệu nhạy cảm không cần thiết. |
| React Router        | Dùng ProtectedRoute và RoleRoute; route Admin/Staff phải kiểm tra vai trò.                                                     |
| Spring Web          | API theo chuẩn REST, response JSON, HTTP status đúng ngữ nghĩa, endpoint đặt dưới /api/v1.                                     |
| Spring Data JPA     | Entity không trả trực tiếp ra API; tránh N+1; dùng pagination và transaction đúng nơi.                                         |
| Spring Security/JWT | JWT filter chạy trước UsernamePasswordAuthenticationFilter; endpoint công khai được cấu hình rõ.                               |
| Bean Validation     | Request DTO dùng @NotBlank, @Email, @Positive, @Size...; lỗi trả về cấu trúc thống nhất.                                       |
| Lombok              | Ưu tiên @Getter/@Setter, @Builder; hạn chế @Data cho Entity có quan hệ hai chiều.                                              |
| MapStruct           | Mapper là component Spring; ánh xạ rõ trường nhạy cảm và trường tính toán.                                                     |

# PHẦN 3: CHỨC NĂNG

## 3.1 Danh sách chức năng

| **Mã** | **Tên chức năng**                          | **Phân hệ**  | **Tác nhân**          |
|--------|--------------------------------------------|--------------|-----------------------|
| F-01   | Đăng ký tài khoản                          | Customer     | Khách hàng            |
| F-02   | Đăng nhập, đăng xuất, làm mới JWT          | Dùng chung   | Tất cả                |
| F-03   | Xem menu, tìm kiếm và lọc sản phẩm         | Customer/POS | Khách hàng, Nhân viên |
| F-04   | Xem chi tiết sản phẩm, chọn size/topping   | Customer/POS | Khách hàng, Nhân viên |
| F-05   | Quản lý giỏ hàng                           | Customer     | Khách hàng            |
| F-06   | Đặt đơn hàng                               | Customer     | Khách hàng            |
| F-07   | Thanh toán đơn hàng                        | Customer/POS | Khách hàng, Nhân viên |
| F-08   | Theo dõi, xem lịch sử và hủy đơn           | Customer     | Khách hàng            |
| F-09   | Tạo đơn tại quầy                           | POS          | Nhân viên, Admin      |
| F-10   | In hóa đơn                                 | POS          | Nhân viên, Admin      |
| F-11   | Duyệt và cập nhật trạng thái đơn           | POS/Admin    | Nhân viên, Admin      |
| F-12   | Quản lý sản phẩm và danh mục               | Admin        | Admin                 |
| F-13   | Quản lý size và topping                    | Admin        | Admin                 |
| F-14   | Quản lý khách hàng                         | Admin        | Admin                 |
| F-15   | Quản lý nhân viên, tài khoản và phân quyền | Admin        | Admin                 |
| F-16   | Quản lý kho nguyên liệu                    | Admin        | Admin                 |
| F-17   | Quản lý mã giảm giá/khuyến mãi             | Admin        | Admin                 |
| F-18   | Thống kê doanh thu                         | Admin        | Admin                 |
| F-19   | Thống kê sản phẩm bán chạy                 | Admin        | Admin                 |
| F-20   | Nhật ký hệ thống và cấu hình               | Admin        | Admin                 |

### 3.1.1 Danh sách giao diện Frontend

| **Trang**            | **Route**                     | **Chức năng giao diện**                                                 |
|----------------------|-------------------------------|-------------------------------------------------------------------------|
| Đăng nhập            | /login                        | Form username/email, password; lưu token an toàn; điều hướng theo role. |
| Trang chủ/Menu       | /; /menu                      | Danh sách sản phẩm, danh mục, tìm kiếm, filter, sản phẩm nổi bật.       |
| Chi tiết sản phẩm    | /products/:id                 | Ảnh, mô tả, size, topping, số lượng, ghi chú, thêm giỏ.                 |
| Giỏ hàng             | /cart                         | Chỉnh số lượng, xóa món, tính tạm tính và khuyến mãi.                   |
| Thanh toán           | /checkout                     | Thông tin nhận hàng, loại đơn, phương thức thanh toán, xác nhận.        |
| Đơn hàng của tôi     | /orders                       | Danh sách, lọc trạng thái, theo dõi và hủy theo điều kiện.              |
| POS tạo đơn          | /pos                          | Menu dạng lưới, giỏ hàng bên cạnh, nhập khách, thanh toán nhanh.        |
| Quản lý đơn          | /pos/orders; /admin/orders    | Danh sách đơn, chi tiết, chuyển trạng thái và ghi chú.                  |
| Quản lý sản phẩm     | /admin/products               | CRUD sản phẩm, ảnh, giá, trạng thái, danh mục.                          |
| Quản lý topping/size | /admin/toppings; /admin/sizes | CRUD topping và size.                                                   |
| Quản lý khách hàng   | /admin/customers              | Tra cứu, xem lịch sử, khóa/mở tài khoản.                                |
| Quản lý nhân viên    | /admin/staff                  | CRUD nhân viên, vai trò và trạng thái.                                  |
| Quản lý kho          | /admin/inventory              | Tồn kho, nhập/xuất, cảnh báo dưới định mức.                             |
| Thống kê             | /admin/reports                | Doanh thu, số đơn, giá trị trung bình, sản phẩm bán chạy.               |

### 3.1.2 Danh sách REST API Backend chính

| **Method**          | **Endpoint**                         | **Mục đích**                            | **Quyền**            |
|---------------------|--------------------------------------|-----------------------------------------|----------------------|
| POST                | /api/v1/auth/register                | Đăng ký khách hàng                      | Public               |
| POST                | /api/v1/auth/login                   | Đăng nhập và cấp JWT                    | Public               |
| GET                 | /api/v1/products                     | Danh sách sản phẩm có phân trang/filter | Public               |
| GET                 | /api/v1/products/{id}                | Chi tiết sản phẩm                       | Public               |
| POST                | /api/v1/orders                       | Tạo đơn trực tuyến                      | CUSTOMER             |
| GET                 | /api/v1/orders/my                    | Đơn của khách hiện tại                  | CUSTOMER             |
| PATCH               | /api/v1/orders/{id}/cancel           | Hủy đơn đủ điều kiện                    | CUSTOMER/ADMIN       |
| POST                | /api/v1/pos/orders                   | Tạo đơn tại quầy                        | STAFF/ADMIN          |
| PATCH               | /api/v1/orders/{id}/status           | Cập nhật trạng thái                     | STAFF/ADMIN          |
| POST                | /api/v1/payments                     | Tạo/ghi nhận thanh toán                 | CUSTOMER/STAFF/ADMIN |
| GET/POST/PUT/DELETE | /api/v1/admin/products               | CRUD sản phẩm                           | ADMIN                |
| GET/POST/PUT/DELETE | /api/v1/admin/categories             | CRUD danh mục                           | ADMIN                |
| GET/POST/PUT/DELETE | /api/v1/admin/toppings               | CRUD topping                            | ADMIN                |
| GET/POST/PUT/DELETE | /api/v1/admin/sizes                  | CRUD size                               | ADMIN                |
| GET/POST/PUT        | /api/v1/admin/users                  | Quản lý người dùng/nhân viên            | ADMIN                |
| GET/POST            | /api/v1/admin/inventory-transactions | Tra cứu và tạo giao dịch kho            | ADMIN                |
| GET/POST/PUT        | /api/v1/admin/promotions             | Quản lý khuyến mãi                      | ADMIN                |
| GET                 | /api/v1/admin/reports/revenue        | Báo cáo doanh thu                       | ADMIN                |

## 3.2. Đăng ký, đăng nhập và xác thực JWT (UC-01)

### 3.2.1. Đặc tả Use Case

<table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Thuộc tính</strong></th>
<th><strong>Nội dung</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Use Case ID</td>
<td>UC-01</td>
</tr>
<tr class="even">
<td>Mô tả</td>
<td>Người dùng tạo tài khoản hoặc đăng nhập để sử dụng chức năng theo vai trò.</td>
</tr>
<tr class="odd">
<td>Tác nhân (Actor)</td>
<td>Khách hàng, Nhân viên, Admin</td>
</tr>
<tr class="even">
<td>Sự ưu tiên</td>
<td>Cao</td>
</tr>
<tr class="odd">
<td>Trigger</td>
<td>Người dùng mở trang đăng ký/đăng nhập hoặc truy cập route cần xác thực.</td>
</tr>
<tr class="even">
<td>Điều kiện cần</td>
<td>Tài khoản tồn tại và đang hoạt động đối với luồng đăng nhập; dữ liệu đăng ký hợp lệ đối với luồng đăng ký.</td>
</tr>
<tr class="odd">
<td>Điều kiện sau</td>
<td>Hệ thống cấp access token JWT, lưu phiên đăng nhập phía Frontend và điều hướng tới khu vực phù hợp.</td>
</tr>
<tr class="even">
<td>Luồng cơ bản</td>
<td>1. Nhập thông tin đăng nhập.<br />
2. Frontend kiểm tra định dạng cơ bản.<br />
3. POST /api/v1/auth/login gửi dữ liệu tới Backend.<br />
4. Spring Security xác thực tài khoản và mật khẩu.<br />
5. Backend tạo JWT chứa userId và role.<br />
6. Frontend lưu trạng thái auth trong Redux Toolkit và điều hướng theo role.</td>
</tr>
<tr class="odd">
<td>Luồng thay thế</td>
<td>A1. Khách hàng chưa có tài khoản chọn Đăng ký; hệ thống kiểm tra username, email, số điện thoại duy nhất rồi tạo role CUSTOMER.<br />
A2. Khi access token hết hạn, hệ thống yêu cầu đăng nhập lại hoặc dùng refresh token nếu được triển khai.</td>
</tr>
<tr class="even">
<td>Luồng ngoại lệ</td>
<td>E1. Sai thông tin đăng nhập: trả HTTP 401 và thông báo phù hợp.<br />
E2. Tài khoản bị khóa: trả HTTP 403.<br />
E3. Dữ liệu đăng ký trùng hoặc không hợp lệ: trả HTTP 400/409.</td>
</tr>
<tr class="odd">
<td>Ràng buộc nghiệp vụ</td>
<td>BR-02.1: Mật khẩu tối thiểu 8 ký tự và phải được hash bằng BCrypt.<br />
BR-02.2: Không trả passwordHash trong response.<br />
BR-02.3: Mỗi tài khoản chỉ có một vai trò chính ở phiên bản 1.0.</td>
</tr>
<tr class="even">
<td>Yêu cầu phi chức năng</td>
<td>NFR-02.1: API xác thực phản hồi dưới 2 giây trong điều kiện bình thường.<br />
NFR-02.2: Token phải có thời hạn và được kiểm tra chữ ký.<br />
NFR-02.3: Thông báo lỗi không tiết lộ tài khoản có tồn tại hay không quá chi tiết.</td>
</tr>
</tbody>
</table>

### 3.2.2. Sơ đồ luồng chi tiết

Luồng chi tiết được mô tả tuần tự trong mục Luồng cơ bản, luồng thay thế và luồng ngoại lệ ở trên. Các request từ giao diện được gửi tới REST API, đi qua Spring Security/JWT, Controller, Service và Repository trước khi ghi nhận vào cơ sở dữ liệu.

### 3.2.3. Giao diện

Trang Login/Register dùng Tailwind CSS, hiển thị validation từng trường, nút hiện/ẩn mật khẩu và trạng thái loading. Route /admin và /pos sử dụng RoleRoute.

### 3.2.4. Mô tả chi tiết trường thông tin

| **Tên tiếng Việt** | **Tên tiếng Anh** | **Loại** | **Bắt buộc?** | **Mô tả**                   |
|--------------------|-------------------|----------|---------------|-----------------------------|
| Tên đăng nhập      | username          | String   | Có            | Duy nhất, 4-50 ký tự.       |
| Mật khẩu           | password          | String   | Có            | Tối thiểu 8 ký tự.          |
| Họ tên             | fullName          | String   | Khi đăng ký   | Tên hiển thị.               |
| Email              | email             | String   | Khi đăng ký   | Đúng định dạng và duy nhất. |
| Số điện thoại      | phone             | String   | Khi đăng ký   | 9-15 chữ số, duy nhất.      |
| Vai trò            | role              | Enum     | Hệ thống gán  | CUSTOMER/STAFF/ADMIN.       |

## 3.3. Xem menu, tìm kiếm và chọn sản phẩm (UC-02)

### 3.3.1. Đặc tả Use Case

<table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Thuộc tính</strong></th>
<th><strong>Nội dung</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Use Case ID</td>
<td>UC-02</td>
</tr>
<tr class="even">
<td>Mô tả</td>
<td>Hiển thị sản phẩm đang bán, cho phép tìm kiếm, lọc danh mục và xem chi tiết tùy chọn.</td>
</tr>
<tr class="odd">
<td>Tác nhân (Actor)</td>
<td>Khách hàng, Nhân viên bán hàng</td>
</tr>
<tr class="even">
<td>Sự ưu tiên</td>
<td>Cao</td>
</tr>
<tr class="odd">
<td>Trigger</td>
<td>Người dùng mở trang Menu hoặc màn hình POS.</td>
</tr>
<tr class="even">
<td>Điều kiện cần</td>
<td>Sản phẩm và danh mục đã được Admin cấu hình, trạng thái ACTIVE.</td>
</tr>
<tr class="odd">
<td>Điều kiện sau</td>
<td>Người dùng chọn được sản phẩm, size, topping và số lượng để đưa vào giỏ/đơn POS.</td>
</tr>
<tr class="even">
<td>Luồng cơ bản</td>
<td>1. Frontend gọi GET /api/v1/products với page, size, keyword, categoryId.<br />
2. Backend trả danh sách ProductResponse có phân trang.<br />
3. Người dùng tìm kiếm hoặc lọc danh mục.<br />
4. Người dùng mở chi tiết sản phẩm.<br />
5. Hệ thống tải size/topping đang hoạt động.<br />
6. Người dùng chọn tùy chọn và thêm vào giỏ hàng.</td>
</tr>
<tr class="odd">
<td>Luồng thay thế</td>
<td>A1. Sản phẩm hết bán được hiển thị trạng thái tạm hết và không cho thêm giỏ.<br />
A2. Nhân viên POS có thể tìm nhanh bằng mã hoặc tên.</td>
</tr>
<tr class="even">
<td>Luồng ngoại lệ</td>
<td>E1. Không tải được menu: hiển thị nút thử lại.<br />
E2. Sản phẩm bị vô hiệu hóa giữa lúc xem và thêm giỏ: Backend từ chối khi tạo đơn.</td>
</tr>
<tr class="odd">
<td>Ràng buộc nghiệp vụ</td>
<td>BR-03.1: Chỉ sản phẩm ACTIVE mới hiển thị cho khách.<br />
BR-03.2: Giá hiển thị = basePrice + extraPrice của size + tổng topping.<br />
BR-03.3: Số lượng mỗi dòng phải lớn hơn 0.</td>
</tr>
<tr class="even">
<td>Yêu cầu phi chức năng</td>
<td>NFR-03.1: Danh sách phải phân trang hoặc lazy load.<br />
NFR-03.2: Ảnh có fallback khi đường dẫn lỗi.<br />
NFR-03.3: Giao diện responsive và dễ thao tác trên màn hình cảm ứng POS.</td>
</tr>
</tbody>
</table>

### 3.3.2. Sơ đồ luồng chi tiết

Luồng chi tiết được mô tả tuần tự trong mục Luồng cơ bản, luồng thay thế và luồng ngoại lệ ở trên. Các request từ giao diện được gửi tới REST API, đi qua Spring Security/JWT, Controller, Service và Repository trước khi ghi nhận vào cơ sở dữ liệu.

### 3.3.3. Giao diện

Trang /menu hiển thị card sản phẩm; /products/:id hiển thị modal hoặc trang chi tiết. POS hiển thị lưới sản phẩm và thanh giỏ hàng cố định.

### 3.3.4. Mô tả chi tiết trường thông tin

| **Tên tiếng Việt** | **Tên tiếng Anh** | **Loại**     | **Bắt buộc?**  | **Mô tả**              |
|--------------------|-------------------|--------------|----------------|------------------------|
| Từ khóa            | keyword           | String       | Không          | Tìm theo tên/mã.       |
| Danh mục           | categoryId        | Long         | Không          | Lọc sản phẩm.          |
| Sản phẩm           | productId         | Long         | Có             | Sản phẩm được chọn.    |
| Kích thước         | sizeId            | Long         | Có nếu áp dụng | Size S/M/L.            |
| Topping            | toppingIds        | List\<Long> | Không          | Danh sách topping.     |
| Số lượng           | quantity          | Integer      | Có             | Lớn hơn 0.             |
| Ghi chú            | note              | String       | Không          | Ví dụ ít đá, ít đường. |

## 3.4. Quản lý giỏ hàng và đặt đơn trực tuyến (UC-03)

### 3.4.1. Đặc tả Use Case

<table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Thuộc tính</strong></th>
<th><strong>Nội dung</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Use Case ID</td>
<td>UC-03</td>
</tr>
<tr class="even">
<td>Mô tả</td>
<td>Khách hàng quản lý các món đã chọn và xác nhận tạo đơn hàng trực tuyến.</td>
</tr>
<tr class="odd">
<td>Tác nhân (Actor)</td>
<td>Khách hàng</td>
</tr>
<tr class="even">
<td>Sự ưu tiên</td>
<td>Cao</td>
</tr>
<tr class="odd">
<td>Trigger</td>
<td>Khách hàng bấm Thêm vào giỏ hoặc Đặt hàng.</td>
</tr>
<tr class="even">
<td>Điều kiện cần</td>
<td>Khách hàng đã đăng nhập khi gửi đơn; giỏ hàng có ít nhất một dòng hợp lệ.</td>
</tr>
<tr class="odd">
<td>Điều kiện sau</td>
<td>Order và OrderDetail được tạo; hệ thống trả orderCode và trạng thái PENDING.</td>
</tr>
<tr class="even">
<td>Luồng cơ bản</td>
<td>1. Thêm sản phẩm cùng tùy chọn vào giỏ Redux.<br />
2. Khách chỉnh số lượng, xóa món hoặc ghi chú.<br />
3. Frontend tính tạm tính để hiển thị.<br />
4. Khách chọn loại đơn: nhận tại quầy hoặc giao hàng.<br />
5. Khách nhập thông tin nhận hàng nếu cần.<br />
6. Frontend gửi CreateOrderRequest tới POST /api/v1/orders.<br />
7. Backend kiểm tra lại giá, trạng thái sản phẩm và khuyến mãi.<br />
8. Backend tạo Order/OrderDetail trong transaction và trả kết quả.</td>
</tr>
<tr class="odd">
<td>Luồng thay thế</td>
<td>A1. Nếu sản phẩm và tùy chọn trùng nhau, giỏ tăng số lượng thay vì tạo dòng mới.<br />
A2. Khách có thể áp mã giảm giá trước khi xác nhận.</td>
</tr>
<tr class="even">
<td>Luồng ngoại lệ</td>
<td>E1. Giá hoặc trạng thái sản phẩm thay đổi: Backend trả dữ liệu cập nhật để khách xác nhận lại.<br />
E2. Địa chỉ giao hàng thiếu: validation lỗi.<br />
E3. Transaction thất bại: không tạo dữ liệu dở dang.</td>
</tr>
<tr class="odd">
<td>Ràng buộc nghiệp vụ</td>
<td>BR-04.1: Giá cuối cùng luôn do Backend tính.<br />
BR-04.2: OrderCode phải duy nhất.<br />
BR-04.3: Khách chỉ được tạo đơn cho tài khoản hiện tại.<br />
BR-04.4: Đơn giao hàng phải có địa chỉ và số điện thoại nhận.</td>
</tr>
<tr class="even">
<td>Yêu cầu phi chức năng</td>
<td>NFR-04.1: Thao tác giỏ hàng phía client phải phản hồi tức thời.<br />
NFR-04.2: Tạo đơn sử dụng transaction.<br />
NFR-04.3: Không tạo trùng đơn khi người dùng bấm nhiều lần; hỗ trợ idempotency hoặc khóa nút khi đang gửi.</td>
</tr>
</tbody>
</table>

### 3.4.2. Sơ đồ luồng chi tiết

Luồng chi tiết được mô tả tuần tự trong mục Luồng cơ bản, luồng thay thế và luồng ngoại lệ ở trên. Các request từ giao diện được gửi tới REST API, đi qua Spring Security/JWT, Controller, Service và Repository trước khi ghi nhận vào cơ sở dữ liệu.

### 3.4.3. Giao diện

Trang /cart hiển thị từng dòng sản phẩm; /checkout hiển thị thông tin nhận hàng, tổng tiền, giảm giá và nút xác nhận đặt hàng.

### 3.4.4. Mô tả chi tiết trường thông tin

| **Tên tiếng Việt** | **Tên tiếng Anh** | **Loại** | **Bắt buộc?** | **Mô tả**                |
|--------------------|-------------------|----------|---------------|--------------------------|
| Loại đơn           | orderType         | Enum     | Có            | PICKUP/DELIVERY/DINE_IN. |
| Địa chỉ giao       | deliveryAddress   | String   | Khi DELIVERY  | Địa chỉ nhận hàng.       |
| Số điện thoại nhận | receiverPhone     | String   | Khi DELIVERY  | Liên hệ người nhận.      |
| Mã giảm giá        | promotionCode     | String   | Không         | Mã hợp lệ.               |
| Ghi chú đơn        | note              | String   | Không         | Yêu cầu chung.           |
| Danh sách món      | items             | List     | Có            | Ít nhất 1 phần tử.       |

## 3.5. Thanh toán đơn hàng (UC-04)

### 3.5.1. Đặc tả Use Case

<table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Thuộc tính</strong></th>
<th><strong>Nội dung</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Use Case ID</td>
<td>UC-04</td>
</tr>
<tr class="even">
<td>Mô tả</td>
<td>Ghi nhận thanh toán tiền mặt hoặc thanh toán trực tuyến cho một đơn hàng.</td>
</tr>
<tr class="odd">
<td>Tác nhân (Actor)</td>
<td>Khách hàng, Nhân viên, Admin, Cổng thanh toán</td>
</tr>
<tr class="even">
<td>Sự ưu tiên</td>
<td>Cao</td>
</tr>
<tr class="odd">
<td>Trigger</td>
<td>Người dùng chọn phương thức và bấm Thanh toán.</td>
</tr>
<tr class="even">
<td>Điều kiện cần</td>
<td>Đơn tồn tại, chưa hủy, số tiền hợp lệ và chưa thanh toán đủ.</td>
</tr>
<tr class="odd">
<td>Điều kiện sau</td>
<td>Payment được ghi nhận; paymentStatus và trạng thái đơn được cập nhật phù hợp.</td>
</tr>
<tr class="even">
<td>Luồng cơ bản</td>
<td>1. Chọn phương thức CASH, BANK_TRANSFER hoặc ONLINE_GATEWAY.<br />
2. Frontend gửi payment request.<br />
3. Backend kiểm tra quyền và số tiền còn phải trả.<br />
4. Với tiền mặt, nhân viên xác nhận số tiền nhận và tiền thừa.<br />
5. Với online, Backend tạo giao dịch và chuyển người dùng tới cổng thanh toán.<br />
6. Backend nhận callback, xác minh chữ ký và cập nhật Payment.<br />
7. Hệ thống trả hóa đơn/thông báo thành công.</td>
</tr>
<tr class="odd">
<td>Luồng thay thế</td>
<td>A1. Cho phép nhiều Payment cho một Order trong trường hợp thanh toán tách nếu cấu hình hỗ trợ.<br />
A2. Giao dịch pending được kiểm tra lại trạng thái.</td>
</tr>
<tr class="even">
<td>Luồng ngoại lệ</td>
<td>E1. Callback sai chữ ký: không cập nhật thanh toán.<br />
E2. Giao dịch thất bại: tạo Payment trạng thái FAILED.<br />
E3. Số tiền thanh toán khác số tiền cần trả: từ chối.</td>
</tr>
<tr class="odd">
<td>Ràng buộc nghiệp vụ</td>
<td>BR-05.1: Không tin dữ liệu amount từ Frontend; Backend lấy số tiền từ Order.<br />
BR-05.2: Transaction code phải duy nhất nếu có.<br />
BR-05.3: Đơn chỉ hoàn thành khi đã thanh toán đủ hoặc theo quy định tiền mặt tại quầy.</td>
</tr>
<tr class="even">
<td>Yêu cầu phi chức năng</td>
<td>NFR-05.1: Thông tin thanh toán nhạy cảm không được ghi log đầy đủ.<br />
NFR-05.2: Callback phải có cơ chế chống gửi lặp.<br />
NFR-05.3: Trạng thái thanh toán phải nhất quán khi lỗi mạng.</td>
</tr>
</tbody>
</table>

### 3.5.2. Sơ đồ luồng chi tiết

Luồng chi tiết được mô tả tuần tự trong mục Luồng cơ bản, luồng thay thế và luồng ngoại lệ ở trên. Các request từ giao diện được gửi tới REST API, đi qua Spring Security/JWT, Controller, Service và Repository trước khi ghi nhận vào cơ sở dữ liệu.

### 3.5.3. Giao diện

Trang /checkout hoặc modal POS hiển thị phương thức, tổng cần trả, tiền khách đưa, tiền thừa và kết quả giao dịch. Có thể in hóa đơn sau thành công.

### 3.5.4. Mô tả chi tiết trường thông tin

| **Tên tiếng Việt** | **Tên tiếng Anh** | **Loại** | **Bắt buộc?**   | **Mô tả**                          |
|--------------------|-------------------|----------|-----------------|------------------------------------|
| Mã đơn             | orderId           | Long     | Có              | Đơn cần thanh toán.                |
| Phương thức        | paymentMethod     | Enum     | Có              | CASH/BANK_TRANSFER/ONLINE_GATEWAY. |
| Số tiền            | amount            | Decimal  | Có              | Do Backend đối chiếu.              |
| Mã giao dịch       | transactionCode   | String   | Tùy phương thức | Duy nhất từ cổng thanh toán.       |
| Trạng thái         | status            | Enum     | Hệ thống gán    | PENDING/SUCCESS/FAILED/REFUNDED.   |

## 3.6. Theo dõi, xem lịch sử và hủy đơn (UC-05)

### 3.6.1. Đặc tả Use Case

<table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Thuộc tính</strong></th>
<th><strong>Nội dung</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Use Case ID</td>
<td>UC-05</td>
</tr>
<tr class="even">
<td>Mô tả</td>
<td>Khách hàng xem đơn thuộc tài khoản, theo dõi trạng thái và hủy khi còn đủ điều kiện.</td>
</tr>
<tr class="odd">
<td>Tác nhân (Actor)</td>
<td>Khách hàng</td>
</tr>
<tr class="even">
<td>Sự ưu tiên</td>
<td>Cao</td>
</tr>
<tr class="odd">
<td>Trigger</td>
<td>Khách mở trang Đơn hàng của tôi hoặc chi tiết đơn.</td>
</tr>
<tr class="even">
<td>Điều kiện cần</td>
<td>Khách đã đăng nhập; đơn thuộc đúng customerId.</td>
</tr>
<tr class="odd">
<td>Điều kiện sau</td>
<td>Thông tin đơn được hiển thị; nếu hủy thành công trạng thái chuyển CANCELLED.</td>
</tr>
<tr class="even">
<td>Luồng cơ bản</td>
<td>1. Frontend gọi GET /api/v1/orders/my.<br />
2. Khách lọc theo trạng thái/thời gian.<br />
3. Khách mở chi tiết để xem sản phẩm, thanh toán và timeline.<br />
4. Nếu đơn còn PENDING, khách bấm Hủy.<br />
5. Backend kiểm tra quyền sở hữu và trạng thái.<br />
6. Backend cập nhật CANCELLED và ghi lý do.</td>
</tr>
<tr class="odd">
<td>Luồng thay thế</td>
<td>A1. Đơn thanh toán online có thể phát sinh yêu cầu hoàn tiền theo quy trình riêng.<br />
A2. Khách có thể đặt lại đơn cũ bằng cách sao chép các món còn hoạt động vào giỏ.</td>
</tr>
<tr class="even">
<td>Luồng ngoại lệ</td>
<td>E1. Đơn không thuộc người dùng: trả 403/404.<br />
E2. Đơn đã pha chế: không cho hủy tự động.<br />
E3. Lỗi hoàn tiền: giữ trạng thái cần xử lý và cảnh báo Admin.</td>
</tr>
<tr class="odd">
<td>Ràng buộc nghiệp vụ</td>
<td>BR-06.1: Khách chỉ hủy trực tiếp khi trạng thái PENDING.<br />
BR-06.2: Lịch sử đơn không được xóa bởi khách.<br />
BR-06.3: Mọi thay đổi trạng thái phải lưu thời điểm và người thực hiện.</td>
</tr>
<tr class="even">
<td>Yêu cầu phi chức năng</td>
<td>NFR-06.1: Danh sách có phân trang.<br />
NFR-06.2: Timeline trạng thái phải rõ ràng và nhất quán.<br />
NFR-06.3: Dữ liệu cá nhân của người khác không được lộ qua ID đoán được.</td>
</tr>
</tbody>
</table>

### 3.6.2. Sơ đồ luồng chi tiết

Luồng chi tiết được mô tả tuần tự trong mục Luồng cơ bản, luồng thay thế và luồng ngoại lệ ở trên. Các request từ giao diện được gửi tới REST API, đi qua Spring Security/JWT, Controller, Service và Repository trước khi ghi nhận vào cơ sở dữ liệu.

### 3.6.3. Giao diện

Trang /orders có thẻ hoặc bảng đơn; /orders/:id có timeline, chi tiết món, thanh toán và nút hủy chỉ hiển thị khi hợp lệ.

### 3.6.4. Mô tả chi tiết trường thông tin

| **Tên tiếng Việt** | **Tên tiếng Anh** | **Loại** | **Bắt buộc?** | **Mô tả**              |
|--------------------|-------------------|----------|---------------|------------------------|
| Mã đơn             | orderCode         | String   | Có            | Mã hiển thị cho khách. |
| Trạng thái         | orderStatus       | Enum     | Có            | Trạng thái hiện tại.   |
| Lý do hủy          | cancelReason      | String   | Khi hủy       | Tối đa 255 ký tự.      |
| Thời gian tạo      | createdAt         | DateTime | Có            | Thời điểm đặt đơn.     |
| Tổng thanh toán    | finalAmount       | Decimal  | Có            | Số tiền cuối cùng.     |

## 3.7. Tạo đơn tại quầy POS và in hóa đơn (UC-06)

### 3.7.1. Đặc tả Use Case

<table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Thuộc tính</strong></th>
<th><strong>Nội dung</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Use Case ID</td>
<td>UC-06</td>
</tr>
<tr class="even">
<td>Mô tả</td>
<td>Nhân viên tạo đơn nhanh cho khách tại quầy, nhận thanh toán và in hóa đơn.</td>
</tr>
<tr class="odd">
<td>Tác nhân (Actor)</td>
<td>Nhân viên bán hàng, Admin</td>
</tr>
<tr class="even">
<td>Sự ưu tiên</td>
<td>Cao</td>
</tr>
<tr class="odd">
<td>Trigger</td>
<td>Nhân viên mở màn hình POS trong ca làm việc.</td>
</tr>
<tr class="even">
<td>Điều kiện cần</td>
<td>Nhân viên đăng nhập role STAFF/ADMIN; sản phẩm đang hoạt động.</td>
</tr>
<tr class="odd">
<td>Điều kiện sau</td>
<td>Đơn POS được tạo, thanh toán ghi nhận và hóa đơn có thể in.</td>
</tr>
<tr class="even">
<td>Luồng cơ bản</td>
<td>1. Tìm/chọn sản phẩm từ lưới POS.<br />
2. Chọn size, topping, số lượng, ghi chú.<br />
3. Chọn khách hàng có sẵn hoặc khách lẻ.<br />
4. Áp dụng khuyến mãi nếu hợp lệ.<br />
5. Hệ thống tính tổng tiền.<br />
6. Nhân viên chọn thanh toán tiền mặt/chuyển khoản.<br />
7. POST /api/v1/pos/orders tạo đơn và payment trong transaction.<br />
8. Frontend hiển thị bản in hóa đơn.</td>
</tr>
<tr class="odd">
<td>Luồng thay thế</td>
<td>A1. Đơn chưa thanh toán có thể lưu tạm nếu cửa hàng cho phép.<br />
A2. Khách hàng mới có thể được tạo nhanh bằng số điện thoại.</td>
</tr>
<tr class="even">
<td>Luồng ngoại lệ</td>
<td>E1. Sản phẩm hết bán: cảnh báo và loại khỏi giỏ.<br />
E2. Tiền khách đưa nhỏ hơn tổng: không hoàn tất.<br />
E3. Máy in lỗi: đơn vẫn lưu và cho phép in lại.</td>
</tr>
<tr class="odd">
<td>Ràng buộc nghiệp vụ</td>
<td>BR-07.1: Đơn POS mặc định orderType DINE_IN hoặc PICKUP.<br />
BR-07.2: Nhân viên chỉ được tạo đơn khi tài khoản ACTIVE.<br />
BR-07.3: Giá do Backend tính lại.</td>
</tr>
<tr class="even">
<td>Yêu cầu phi chức năng</td>
<td>NFR-07.1: POS tối ưu thao tác bàn phím/màn hình cảm ứng.<br />
NFR-07.2: Phản hồi thao tác chọn món dưới 500 ms phía client.<br />
NFR-07.3: Cho phép in lại hóa đơn có ghi nhận số lần nếu cần.</td>
</tr>
</tbody>
</table>

### 3.7.2. Sơ đồ luồng chi tiết

Luồng chi tiết được mô tả tuần tự trong mục Luồng cơ bản, luồng thay thế và luồng ngoại lệ ở trên. Các request từ giao diện được gửi tới REST API, đi qua Spring Security/JWT, Controller, Service và Repository trước khi ghi nhận vào cơ sở dữ liệu.

### 3.7.3. Giao diện

Trang /pos có ba khu vực: danh mục/tìm kiếm, lưới sản phẩm và giỏ đơn. Modal thanh toán hiển thị tiền nhận, tiền thừa và nút In hóa đơn.

### 3.7.4. Mô tả chi tiết trường thông tin

| **Tên tiếng Việt** | **Tên tiếng Anh** | **Loại** | **Bắt buộc?** | **Mô tả**                   |
|--------------------|-------------------|----------|---------------|-----------------------------|
| Khách hàng         | customerId        | Long     | Không         | Để trống khi khách lẻ.      |
| Loại đơn           | orderType         | Enum     | Có            | DINE_IN/PICKUP.             |
| Món trong đơn      | items             | List     | Có            | Danh sách lựa chọn.         |
| Tiền khách đưa     | cashReceived      | Decimal  | Khi CASH      | Không nhỏ hơn tổng.         |
| Tiền thừa          | changeAmount      | Decimal  | Hệ thống tính | cashReceived - finalAmount. |

## 3.8. Duyệt và cập nhật trạng thái đơn (UC-07)

### 3.8.1. Đặc tả Use Case

<table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Thuộc tính</strong></th>
<th><strong>Nội dung</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Use Case ID</td>
<td>UC-07</td>
</tr>
<tr class="even">
<td>Mô tả</td>
<td>Nhân viên tiếp nhận, pha chế và cập nhật tiến trình đơn theo luồng trạng thái hợp lệ.</td>
</tr>
<tr class="odd">
<td>Tác nhân (Actor)</td>
<td>Nhân viên bán hàng, Admin</td>
</tr>
<tr class="even">
<td>Sự ưu tiên</td>
<td>Cao</td>
</tr>
<tr class="odd">
<td>Trigger</td>
<td>Có đơn mới hoặc người dùng mở trang quản lý đơn.</td>
</tr>
<tr class="even">
<td>Điều kiện cần</td>
<td>Người dùng có role STAFF/ADMIN; đơn tồn tại và chưa ở trạng thái kết thúc.</td>
</tr>
<tr class="odd">
<td>Điều kiện sau</td>
<td>Trạng thái mới được lưu, khách hàng nhìn thấy cập nhật và có thể nhận thông báo.</td>
</tr>
<tr class="even">
<td>Luồng cơ bản</td>
<td>1. Tải danh sách đơn theo trạng thái.<br />
2. Mở chi tiết đơn.<br />
3. Chọn hành động Xác nhận, Bắt đầu pha chế, Sẵn sàng, Đang giao hoặc Hoàn thành.<br />
4. Backend kiểm tra state transition.<br />
5. Cập nhật status, updatedAt và người thực hiện.<br />
6. Frontend cập nhật danh sách; hệ thống gửi thông báo nếu triển khai.</td>
</tr>
<tr class="odd">
<td>Luồng thay thế</td>
<td>A1. Admin có thể hủy đơn CONFIRMED kèm lý do.<br />
A2. Danh sách có thể tự động làm mới hoặc dùng WebSocket ở phiên bản sau.</td>
</tr>
<tr class="even">
<td>Luồng ngoại lệ</td>
<td>E1. Chuyển trạng thái không hợp lệ: trả 409 Conflict.<br />
E2. Hai nhân viên cập nhật đồng thời: dùng optimistic locking hoặc kiểm tra version.</td>
</tr>
<tr class="odd">
<td>Ràng buộc nghiệp vụ</td>
<td>BR-08.1: Không được bỏ qua trạng thái bắt buộc.<br />
BR-08.2: Mọi thay đổi phải có audit log.<br />
BR-08.3: Đơn COMPLETED/CANCELLED không sửa trạng thái thông thường.</td>
</tr>
<tr class="even">
<td>Yêu cầu phi chức năng</td>
<td>NFR-08.1: Cập nhật trạng thái phản hồi dưới 2 giây.<br />
NFR-08.2: Giao diện hiển thị màu/badge nhất quán.<br />
NFR-08.3: API phải chống cập nhật đồng thời gây mất dữ liệu.</td>
</tr>
</tbody>
</table>

### 3.8.2. Sơ đồ luồng chi tiết

Luồng chi tiết được mô tả tuần tự trong mục Luồng cơ bản, luồng thay thế và luồng ngoại lệ ở trên. Các request từ giao diện được gửi tới REST API, đi qua Spring Security/JWT, Controller, Service và Repository trước khi ghi nhận vào cơ sở dữ liệu.

### 3.8.3. Giao diện

Trang /pos/orders và /admin/orders có bộ lọc trạng thái, bảng đơn, drawer chi tiết và các nút hành động hợp lệ theo trạng thái hiện tại.

### 3.8.4. Mô tả chi tiết trường thông tin

| **Tên tiếng Việt** | **Tên tiếng Anh** | **Loại** | **Bắt buộc?** | **Mô tả**           |
|--------------------|-------------------|----------|---------------|---------------------|
| Mã đơn             | orderId           | Long     | Có            | Đơn cần cập nhật.   |
| Trạng thái mới     | newStatus         | Enum     | Có            | Theo state machine. |
| Lý do              | reason            | String   | Khi hủy       | Lý do thay đổi.     |
| Phiên bản          | version           | Long     | Khuyến nghị   | Optimistic locking. |
| Người cập nhật     | updatedBy         | Long     | Hệ thống lấy  | Từ JWT hiện tại.    |

## 3.9. Quản lý sản phẩm, danh mục, size và topping (UC-08)

### 3.9.1. Đặc tả Use Case

<table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Thuộc tính</strong></th>
<th><strong>Nội dung</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Use Case ID</td>
<td>UC-08</td>
</tr>
<tr class="even">
<td>Mô tả</td>
<td>Admin tạo, sửa, bật/tắt và tra cứu cấu hình menu.</td>
</tr>
<tr class="odd">
<td>Tác nhân (Actor)</td>
<td>Admin</td>
</tr>
<tr class="even">
<td>Sự ưu tiên</td>
<td>Trung bình</td>
</tr>
<tr class="odd">
<td>Trigger</td>
<td>Admin truy cập các trang quản lý menu.</td>
</tr>
<tr class="even">
<td>Điều kiện cần</td>
<td>Admin đăng nhập và có quyền ADMIN.</td>
</tr>
<tr class="odd">
<td>Điều kiện sau</td>
<td>Dữ liệu menu được cập nhật và phản ánh trên Customer/POS.</td>
</tr>
<tr class="even">
<td>Luồng cơ bản</td>
<td>1. Chọn loại dữ liệu cần quản lý.<br />
2. Xem danh sách có tìm kiếm/phân trang.<br />
3. Chọn Thêm mới hoặc Chỉnh sửa.<br />
4. Nhập dữ liệu và tải ảnh/URL ảnh.<br />
5. Frontend và Backend validation.<br />
6. Service kiểm tra trùng tên/mã và quan hệ.<br />
7. Repository lưu dữ liệu.<br />
8. Danh sách Redux được cập nhật.</td>
</tr>
<tr class="odd">
<td>Luồng thay thế</td>
<td>A1. Thay vì xóa dữ liệu đã phát sinh đơn, Admin chuyển trạng thái INACTIVE.<br />
A2. Có thể thay đổi thứ tự hiển thị sản phẩm/danh mục.</td>
</tr>
<tr class="even">
<td>Luồng ngoại lệ</td>
<td>E1. Tên/mã trùng: trả 409.<br />
E2. Giá âm hoặc dữ liệu sai: trả 400.<br />
E3. Không cho xóa cứng sản phẩm đã có OrderDetail.</td>
</tr>
<tr class="odd">
<td>Ràng buộc nghiệp vụ</td>
<td>BR-09.1: Base price và extra price không âm.<br />
BR-09.2: Sản phẩm phải thuộc danh mục hợp lệ.<br />
BR-09.3: Xóa logic được ưu tiên để bảo toàn lịch sử.</td>
</tr>
<tr class="even">
<td>Yêu cầu phi chức năng</td>
<td>NFR-09.1: Danh sách phân trang.<br />
NFR-09.2: Ảnh được giới hạn loại/kích thước nếu upload.<br />
NFR-09.3: Thay đổi quan trọng được audit log.</td>
</tr>
</tbody>
</table>

### 3.9.2. Sơ đồ luồng chi tiết

Luồng chi tiết được mô tả tuần tự trong mục Luồng cơ bản, luồng thay thế và luồng ngoại lệ ở trên. Các request từ giao diện được gửi tới REST API, đi qua Spring Security/JWT, Controller, Service và Repository trước khi ghi nhận vào cơ sở dữ liệu.

### 3.9.3. Giao diện

Các trang /admin/products, /admin/categories, /admin/sizes, /admin/toppings dùng bảng, form modal/drawer, confirm trước khi vô hiệu hóa.

### 3.9.4. Mô tả chi tiết trường thông tin

| **Tên tiếng Việt** | **Tên tiếng Anh** | **Loại** | **Bắt buộc?** | **Mô tả**               |
|--------------------|-------------------|----------|---------------|-------------------------|
| Tên                | name              | String   | Có            | Tên dữ liệu.            |
| Mã                 | code              | String   | Khuyến nghị   | Duy nhất.               |
| Giá cơ bản         | basePrice         | Decimal  | Với sản phẩm  | Không âm.               |
| Giá cộng thêm      | extraPrice        | Decimal  | Với size      | Không âm.               |
| Giá topping        | price             | Decimal  | Với topping   | Không âm.               |
| Trạng thái         | status            | Enum     | Có            | ACTIVE/INACTIVE.        |
| Ảnh                | imageUrl          | String   | Không         | URL hoặc đường dẫn ảnh. |

## 3.10. Quản lý khách hàng, nhân viên, tài khoản và phân quyền (UC-09)

### 3.10.1. Đặc tả Use Case

<table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Thuộc tính</strong></th>
<th><strong>Nội dung</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Use Case ID</td>
<td>UC-09</td>
</tr>
<tr class="even">
<td>Mô tả</td>
<td>Admin tra cứu khách hàng, tạo/cập nhật nhân viên, khóa/mở tài khoản và gán vai trò.</td>
</tr>
<tr class="odd">
<td>Tác nhân (Actor)</td>
<td>Admin</td>
</tr>
<tr class="even">
<td>Sự ưu tiên</td>
<td>Trung bình</td>
</tr>
<tr class="odd">
<td>Trigger</td>
<td>Admin mở trang quản lý người dùng.</td>
</tr>
<tr class="even">
<td>Điều kiện cần</td>
<td>Admin đã xác thực và có quyền phù hợp.</td>
</tr>
<tr class="odd">
<td>Điều kiện sau</td>
<td>Thông tin người dùng và trạng thái tài khoản được cập nhật.</td>
</tr>
<tr class="even">
<td>Luồng cơ bản</td>
<td>1. Tải danh sách user theo role/status/keyword.<br />
2. Mở chi tiết khách hàng hoặc nhân viên.<br />
3. Tạo nhân viên mới hoặc chỉnh sửa thông tin.<br />
4. Gán role STAFF/ADMIN theo chính sách.<br />
5. Khóa/mở tài khoản khi cần.<br />
6. Backend validation và lưu thay đổi.<br />
7. Ghi audit log.</td>
</tr>
<tr class="odd">
<td>Luồng thay thế</td>
<td>A1. Nhân viên có thể tự cập nhật một số thông tin hồ sơ nếu được cho phép.<br />
A2. Admin đặt lại mật khẩu bằng quy trình phát sinh mật khẩu tạm hoặc link reset.</td>
</tr>
<tr class="even">
<td>Luồng ngoại lệ</td>
<td>E1. Không cho Admin tự xóa/khóa tài khoản cuối cùng có quyền quản trị.<br />
E2. Email/số điện thoại trùng: trả 409.<br />
E3. Không hiển thị mật khẩu.</td>
</tr>
<tr class="odd">
<td>Ràng buộc nghiệp vụ</td>
<td>BR-10.1: Username/email/phone phải duy nhất theo cấu hình.<br />
BR-10.2: Khóa tài khoản có hiệu lực với lần xác thực tiếp theo.<br />
BR-10.3: Không xóa lịch sử đơn của khách khi khóa tài khoản.</td>
</tr>
<tr class="even">
<td>Yêu cầu phi chức năng</td>
<td>NFR-10.1: Dữ liệu cá nhân chỉ hiển thị theo quyền cần thiết.<br />
NFR-10.2: Thao tác phân quyền phải được log.<br />
NFR-10.3: Mật khẩu tạm phải đổi ở lần đăng nhập đầu nếu triển khai.</td>
</tr>
</tbody>
</table>

### 3.10.2. Sơ đồ luồng chi tiết

Luồng chi tiết được mô tả tuần tự trong mục Luồng cơ bản, luồng thay thế và luồng ngoại lệ ở trên. Các request từ giao diện được gửi tới REST API, đi qua Spring Security/JWT, Controller, Service và Repository trước khi ghi nhận vào cơ sở dữ liệu.

### 3.10.3. Giao diện

Trang /admin/customers và /admin/staff có bộ lọc, bảng, trang chi tiết, nút khóa/mở và form phân quyền.

### 3.10.4. Mô tả chi tiết trường thông tin

| **Tên tiếng Việt** | **Tên tiếng Anh** | **Loại** | **Bắt buộc?**            | **Mô tả**               |
|--------------------|-------------------|----------|--------------------------|-------------------------|
| Họ tên             | fullName          | String   | Có                       | Tên người dùng.         |
| Tên đăng nhập      | username          | String   | Có                       | Duy nhất.               |
| Email              | email             | String   | Không/Có theo chính sách | Đúng định dạng.         |
| Số điện thoại      | phone             | String   | Có                       | Duy nhất.               |
| Vai trò            | role              | Enum     | Có                       | CUSTOMER/STAFF/ADMIN.   |
| Trạng thái         | status            | Enum     | Có                       | ACTIVE/LOCKED/INACTIVE. |

## 3.11. Quản lý kho nguyên liệu (UC-10)

### 3.11.1. Đặc tả Use Case

<table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Thuộc tính</strong></th>
<th><strong>Nội dung</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Use Case ID</td>
<td>UC-10</td>
</tr>
<tr class="even">
<td>Mô tả</td>
<td>Admin quản lý danh mục nguyên liệu, số lượng tồn, định mức và giao dịch nhập/xuất/điều chỉnh.</td>
</tr>
<tr class="odd">
<td>Tác nhân (Actor)</td>
<td>Admin</td>
</tr>
<tr class="even">
<td>Sự ưu tiên</td>
<td>Trung bình</td>
</tr>
<tr class="odd">
<td>Trigger</td>
<td>Admin mở trang kho hoặc thực hiện nghiệp vụ nhập/xuất.</td>
</tr>
<tr class="even">
<td>Điều kiện cần</td>
<td>Nguyên liệu tồn tại; Admin có quyền; số lượng giao dịch hợp lệ.</td>
</tr>
<tr class="odd">
<td>Điều kiện sau</td>
<td>Tồn kho được cập nhật và InventoryTransaction được lưu.</td>
</tr>
<tr class="even">
<td>Luồng cơ bản</td>
<td>1. Xem danh sách tồn kho và cảnh báo dưới định mức.<br />
2. Chọn nguyên liệu và loại giao dịch IN/OUT/ADJUSTMENT.<br />
3. Nhập số lượng, đơn vị và ghi chú.<br />
4. Backend kiểm tra số lượng và quyền.<br />
5. Service tạo transaction và cập nhật tồn trong một giao dịch cơ sở dữ liệu.<br />
6. Trả kết quả và làm mới dashboard kho.</td>
</tr>
<tr class="odd">
<td>Luồng thay thế</td>
<td>A1. Khi đơn hoàn thành, hệ thống có thể tự động trừ kho theo công thức nguyên liệu nếu module Recipe được bổ sung.<br />
A2. Cho phép xuất báo cáo giao dịch kho theo thời gian.</td>
</tr>
<tr class="even">
<td>Luồng ngoại lệ</td>
<td>E1. Xuất vượt tồn: từ chối hoặc yêu cầu quyền đặc biệt.<br />
E2. Cập nhật đồng thời: khóa hoặc optimistic locking.</td>
</tr>
<tr class="odd">
<td>Ràng buộc nghiệp vụ</td>
<td>BR-11.1: Số lượng giao dịch phải lớn hơn 0.<br />
BR-11.2: Không được âm tồn kho nếu chính sách không cho phép.<br />
BR-11.3: Mọi điều chỉnh phải có lý do và người thực hiện.</td>
</tr>
<tr class="even">
<td>Yêu cầu phi chức năng</td>
<td>NFR-11.1: Transaction phải bảo đảm tính nhất quán.<br />
NFR-11.2: Cảnh báo tồn thấp hiển thị rõ.<br />
NFR-11.3: Danh sách giao dịch có phân trang và lọc ngày.</td>
</tr>
</tbody>
</table>

### 3.11.2. Sơ đồ luồng chi tiết

Luồng chi tiết được mô tả tuần tự trong mục Luồng cơ bản, luồng thay thế và luồng ngoại lệ ở trên. Các request từ giao diện được gửi tới REST API, đi qua Spring Security/JWT, Controller, Service và Repository trước khi ghi nhận vào cơ sở dữ liệu.

### 3.11.3. Giao diện

Trang /admin/inventory hiển thị thẻ tổng quan, bảng nguyên liệu, badge cảnh báo và modal nhập/xuất/điều chỉnh.

### 3.11.4. Mô tả chi tiết trường thông tin

| **Tên tiếng Việt** | **Tên tiếng Anh** | **Loại** | **Bắt buộc?**     | **Mô tả**                 |
|--------------------|-------------------|----------|-------------------|---------------------------|
| Nguyên liệu        | ingredientId      | Long     | Có                | Nguyên liệu cần cập nhật. |
| Loại giao dịch     | transactionType   | Enum     | Có                | IN/OUT/ADJUSTMENT.        |
| Số lượng           | quantity          | Decimal  | Có                | Lớn hơn 0.                |
| Đơn vị             | unit              | String   | Có                | g, ml, kg, chai...        |
| Định mức tối thiểu | minimumQuantity   | Decimal  | Không             | Ngưỡng cảnh báo.          |
| Ghi chú            | note              | String   | Có khi điều chỉnh | Lý do giao dịch.          |

## 3.12. Quản lý khuyến mãi và mã giảm giá (UC-11)

### 3.12.1. Đặc tả Use Case

<table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Thuộc tính</strong></th>
<th><strong>Nội dung</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Use Case ID</td>
<td>UC-11</td>
</tr>
<tr class="even">
<td>Mô tả</td>
<td>Admin tạo và quản lý chương trình giảm giá; hệ thống kiểm tra điều kiện khi áp dụng đơn.</td>
</tr>
<tr class="odd">
<td>Tác nhân (Actor)</td>
<td>Admin</td>
</tr>
<tr class="even">
<td>Sự ưu tiên</td>
<td>Trung bình</td>
</tr>
<tr class="odd">
<td>Trigger</td>
<td>Admin mở trang khuyến mãi hoặc người dùng nhập mã trên đơn.</td>
</tr>
<tr class="even">
<td>Điều kiện cần</td>
<td>Admin có quyền tạo/sửa; mã áp dụng tồn tại, đang hoạt động và trong thời gian hiệu lực.</td>
</tr>
<tr class="odd">
<td>Điều kiện sau</td>
<td>Khuyến mãi được lưu hoặc số tiền giảm được tính đúng trên Order.</td>
</tr>
<tr class="even">
<td>Luồng cơ bản</td>
<td>1. Admin nhập mã, loại giảm, giá trị, đơn tối thiểu, thời gian và giới hạn.<br />
2. Backend kiểm tra mã duy nhất và dữ liệu hợp lệ.<br />
3. Khuyến mãi được lưu ACTIVE/INACTIVE.<br />
4. Khi đặt hàng, người dùng nhập promotionCode.<br />
5. Service kiểm tra điều kiện.<br />
6. Tính discountAmount và finalAmount, lưu promotionId vào Order.</td>
</tr>
<tr class="odd">
<td>Luồng thay thế</td>
<td>A1. Loại giảm PERCENTAGE có thể có mức giảm tối đa.<br />
A2. Loại FIXED_AMOUNT giảm số tiền cố định nhưng không làm finalAmount âm.</td>
</tr>
<tr class="even">
<td>Luồng ngoại lệ</td>
<td>E1. Mã hết hạn/chưa bắt đầu/không đủ đơn tối thiểu: từ chối có thông báo.<br />
E2. Mã vượt giới hạn sử dụng: từ chối.</td>
</tr>
<tr class="odd">
<td>Ràng buộc nghiệp vụ</td>
<td>BR-12.1: Mã khuyến mãi duy nhất, không phân biệt hoa thường nếu cấu hình.<br />
BR-12.2: Phần trăm giảm từ 0 đến 100.<br />
BR-12.3: Final amount không nhỏ hơn 0.<br />
BR-12.4: Một đơn chỉ áp dụng một mã ở phiên bản 1.0.</td>
</tr>
<tr class="even">
<td>Yêu cầu phi chức năng</td>
<td>NFR-12.1: Tính khuyến mãi phải thực hiện ở Backend.<br />
NFR-12.2: Thời gian dùng timezone thống nhất.<br />
NFR-12.3: Cập nhật usage count phải an toàn khi đồng thời.</td>
</tr>
</tbody>
</table>

### 3.12.2. Sơ đồ luồng chi tiết

Luồng chi tiết được mô tả tuần tự trong mục Luồng cơ bản, luồng thay thế và luồng ngoại lệ ở trên. Các request từ giao diện được gửi tới REST API, đi qua Spring Security/JWT, Controller, Service và Repository trước khi ghi nhận vào cơ sở dữ liệu.

### 3.12.3. Giao diện

Trang /admin/promotions có bảng trạng thái và form thời gian; giỏ hàng/checkout có ô nhập mã và hiển thị lý do không hợp lệ.

### 3.12.4. Mô tả chi tiết trường thông tin

| **Tên tiếng Việt** | **Tên tiếng Anh** | **Loại** | **Bắt buộc?** | **Mô tả**                |
|--------------------|-------------------|----------|---------------|--------------------------|
| Mã khuyến mãi      | code              | String   | Có            | Duy nhất.                |
| Loại giảm          | discountType      | Enum     | Có            | PERCENTAGE/FIXED_AMOUNT. |
| Giá trị giảm       | discountValue     | Decimal  | Có            | Theo loại.               |
| Đơn tối thiểu      | minimumOrder      | Decimal  | Không         | Điều kiện áp dụng.       |
| Ngày bắt đầu       | startDate         | DateTime | Có            | Bắt đầu hiệu lực.        |
| Ngày kết thúc      | endDate           | DateTime | Có            | Sau startDate.           |
| Trạng thái         | status            | Enum     | Có            | ACTIVE/INACTIVE.         |

## 3.13. Thống kê doanh thu và sản phẩm bán chạy (UC-12)

### 3.13.1. Đặc tả Use Case

<table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Thuộc tính</strong></th>
<th><strong>Nội dung</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Use Case ID</td>
<td>UC-12</td>
</tr>
<tr class="even">
<td>Mô tả</td>
<td>Admin theo dõi các chỉ số kinh doanh theo ngày, tuần, tháng và khoảng thời gian tùy chọn.</td>
</tr>
<tr class="odd">
<td>Tác nhân (Actor)</td>
<td>Admin</td>
</tr>
<tr class="even">
<td>Sự ưu tiên</td>
<td>Trung bình</td>
</tr>
<tr class="odd">
<td>Trigger</td>
<td>Admin mở Dashboard hoặc trang Báo cáo.</td>
</tr>
<tr class="even">
<td>Điều kiện cần</td>
<td>Admin đã đăng nhập; dữ liệu đơn và thanh toán đã tồn tại.</td>
</tr>
<tr class="odd">
<td>Điều kiện sau</td>
<td>Hệ thống hiển thị chỉ số, biểu đồ và bảng thống kê theo bộ lọc.</td>
</tr>
<tr class="even">
<td>Luồng cơ bản</td>
<td>1. Chọn khoảng thời gian và cửa hàng nếu có.<br />
2. Frontend gọi /api/v1/admin/reports/revenue.<br />
3. Backend tổng hợp các Order COMPLETED và Payment SUCCESS theo quy tắc.<br />
4. Trả doanh thu, số đơn, giá trị đơn trung bình, sản phẩm bán chạy.<br />
5. Frontend hiển thị KPI, biểu đồ và bảng.<br />
6. Admin có thể xuất CSV/Excel nếu được triển khai.</td>
</tr>
<tr class="odd">
<td>Luồng thay thế</td>
<td>A1. So sánh với kỳ trước.<br />
A2. Lọc theo nhân viên, loại đơn, phương thức thanh toán.</td>
</tr>
<tr class="even">
<td>Luồng ngoại lệ</td>
<td>E1. Khoảng ngày không hợp lệ: validation lỗi.<br />
E2. Dữ liệu lớn: Backend giới hạn khoảng thời gian hoặc dùng truy vấn tối ưu.</td>
</tr>
<tr class="odd">
<td>Ràng buộc nghiệp vụ</td>
<td>BR-13.1: Chỉ tính doanh thu theo đơn hoàn thành và thanh toán thành công, tránh tính trùng nhiều Payment.<br />
BR-13.2: Đơn hủy không tính doanh thu.<br />
BR-13.3: Múi giờ báo cáo phải thống nhất với cửa hàng.</td>
</tr>
<tr class="even">
<td>Yêu cầu phi chức năng</td>
<td>NFR-13.1: Dashboard tải trong 3 giây với khoảng thời gian phổ biến.<br />
NFR-13.2: Truy vấn tổng hợp có index phù hợp.<br />
NFR-13.3: Số liệu hiển thị định dạng tiền tệ và ngày giờ rõ ràng.</td>
</tr>
</tbody>
</table>

### 3.13.2. Sơ đồ luồng chi tiết

Luồng chi tiết được mô tả tuần tự trong mục Luồng cơ bản, luồng thay thế và luồng ngoại lệ ở trên. Các request từ giao diện được gửi tới REST API, đi qua Spring Security/JWT, Controller, Service và Repository trước khi ghi nhận vào cơ sở dữ liệu.

### 3.13.3. Giao diện

Trang /admin và /admin/reports hiển thị các KPI, biểu đồ doanh thu, bảng top sản phẩm, bộ lọc ngày và nút xuất báo cáo.

### 3.13.4. Mô tả chi tiết trường thông tin

| **Tên tiếng Việt** | **Tên tiếng Anh** | **Loại** | **Bắt buộc?** | **Mô tả**                 |
|--------------------|-------------------|----------|---------------|---------------------------|
| Từ ngày            | fromDate          | Date     | Có            | Ngày bắt đầu.             |
| Đến ngày           | toDate            | Date     | Có            | Ngày kết thúc.            |
| Doanh thu          | revenue           | Decimal  | Kết quả       | Tổng hợp hợp lệ.          |
| Số đơn             | orderCount        | Long     | Kết quả       | Số đơn hoàn thành.        |
| Giá trị trung bình | averageOrderValue | Decimal  | Kết quả       | Revenue/orderCount.       |
| Sản phẩm bán chạy  | topProducts       | List     | Kết quả       | Tên, số lượng, doanh thu. |

# PHẦN 4: CÁC COMPONENT, THÔNG BÁO, CẢNH BÁO

## 4.1 Component Frontend dùng chung

| **Component**               | **Mục đích**                                  | **Ghi chú**                                        |
|-----------------------------|-----------------------------------------------|----------------------------------------------------|
| AppLayout                   | Khung điều hướng tổng thể.                    | Có biến thể Customer, POS, Admin.                  |
| ProtectedRoute/RoleRoute    | Bảo vệ route và kiểm tra vai trò.             | Lấy auth state từ Redux Toolkit.                   |
| DataTable                   | Hiển thị danh sách, phân trang, sort, filter. | Dùng cho trang Admin.                              |
| ProductCard                 | Hiển thị sản phẩm.                            | Dùng ở menu và POS.                                |
| CartDrawer/CartPanel        | Hiển thị giỏ hàng.                            | Tính tạm tính phía client để UX, Backend tính lại. |
| FormField                   | Label, input và thông báo validation.         | Tái sử dụng cho form.                              |
| ConfirmDialog               | Xác nhận thao tác nguy hiểm.                  | Hủy đơn, khóa tài khoản, vô hiệu hóa dữ liệu.      |
| StatusBadge                 | Hiển thị trạng thái theo màu/chữ.             | Không chỉ dựa vào màu để đảm bảo dễ tiếp cận.      |
| Toast/Alert                 | Thông báo thành công, lỗi, cảnh báo.          | Không chứa dữ liệu nhạy cảm.                       |
| Loading/Skeleton/EmptyState | Trạng thái tải và rỗng.                       | Bắt buộc cho trang gọi API.                        |

## 4.2 Cấu trúc phản hồi API và lỗi

| **Trường** | **Kiểu**     | **Mô tả**                            |
|------------|--------------|--------------------------------------|
| success    | Boolean      | Kết quả yêu cầu.                     |
| message    | String       | Thông báo có thể hiển thị.           |
| data       | Object/Array | Dữ liệu trả về.                      |
| errors     | Object/List  | Chi tiết lỗi validation theo trường. |
| timestamp  | DateTime     | Thời điểm phản hồi.                  |
| path       | String       | Endpoint phát sinh lỗi.              |
| status     | Integer      | HTTP status.                         |

## 4.3 Danh sách thông báo và cảnh báo

| **Mã**   | **Nội dung**                                                            | **Loại** | **Điều kiện**                   |
|----------|-------------------------------------------------------------------------|----------|---------------------------------|
| MSG-001  | Đăng nhập thành công.                                                   | Success  | Sau khi xác thực thành công.    |
| ERR-001  | Tên đăng nhập hoặc mật khẩu không chính xác.                            | Error    | HTTP 401.                       |
| ERR-002  | Tài khoản đã bị khóa. Vui lòng liên hệ quản trị viên.                   | Error    | HTTP 403.                       |
| MSG-002  | Đã thêm sản phẩm vào giỏ hàng.                                          | Success  | Thêm giỏ thành công.            |
| WARN-001 | Sản phẩm không còn bán hoặc giá đã thay đổi. Vui lòng kiểm tra lại đơn. | Warning  | Kiểm tra lại khi tạo đơn.       |
| MSG-003  | Đặt hàng thành công. Mã đơn: {orderCode}.                               | Success  | Tạo order thành công.           |
| ERR-003  | Không thể hủy đơn vì đơn đã được pha chế.                               | Error    | Vi phạm trạng thái hủy.         |
| MSG-004  | Thanh toán thành công.                                                  | Success  | Payment SUCCESS.                |
| ERR-004  | Thanh toán thất bại. Vui lòng thử lại.                                  | Error    | Payment FAILED.                 |
| MSG-005  | Cập nhật trạng thái đơn thành công.                                     | Success  | STAFF/ADMIN cập nhật.           |
| WARN-002 | Nguyên liệu {ingredientName} đã dưới định mức.                          | Warning  | Cảnh báo tồn kho.               |
| ERR-005  | Bạn không có quyền thực hiện chức năng này.                             | Error    | HTTP 403.                       |
| ERR-006  | Dữ liệu không hợp lệ. Vui lòng kiểm tra các trường được đánh dấu.       | Error    | Bean Validation.                |
| ERR-007  | Hệ thống đang bận. Vui lòng thử lại sau.                                | Error    | HTTP 500, không lộ stack trace. |

## 4.4 Quy tắc Validation chính

| **Đối tượng** | **Ràng buộc**                                                                 |
|---------------|-------------------------------------------------------------------------------|
| User          | username 4-50 ký tự; password >= 8; email đúng định dạng; phone 9-15 chữ số. |
| Product       | name không rỗng; basePrice >= 0; categoryId tồn tại; status hợp lệ.          |
| Order         | items không rỗng; quantity > 0; deliveryAddress bắt buộc khi DELIVERY.       |
| Payment       | orderId tồn tại; method hợp lệ; số tiền được Backend đối chiếu.               |
| Promotion     | code duy nhất; discountValue hợp lệ; endDate sau startDate.                   |
| Inventory     | quantity > 0; không cho xuất vượt tồn nếu chính sách cấm âm.                 |

# PHẦN 5: LINK ISSUE

Bảng dưới đây dùng để liên kết yêu cầu trong SRS với Epic/Story/Task trên Jira hoặc công cụ quản lý công việc. Mã issue có thể được cập nhật khi dự án được khởi tạo chính thức.

| **Mã dự kiến** | **Yêu cầu liên quan** | **Tên Epic**                         | **Trạng thái** |
|----------------|-----------------------|--------------------------------------|----------------|
| EPIC-AUTH      | F-01, F-02            | Authentication & Authorization       | Chưa tạo       |
| EPIC-CUSTOMER  | F-03 đến F-08         | Customer Ordering                    | Chưa tạo       |
| EPIC-POS       | F-09 đến F-11         | Sales POS & Order Processing         | Chưa tạo       |
| EPIC-CATALOG   | F-12, F-13            | Product Catalog Management           | Chưa tạo       |
| EPIC-USERS     | F-14, F-15            | Customer, Staff & Account Management | Chưa tạo       |
| EPIC-INVENTORY | F-16                  | Inventory Management                 | Chưa tạo       |
| EPIC-PROMOTION | F-17                  | Promotion Management                 | Chưa tạo       |
| EPIC-REPORT    | F-18, F-19            | Revenue & Product Reports            | Chưa tạo       |
| EPIC-SYSTEM    | F-20                  | System Log & Configuration           | Chưa tạo       |

# PHỤ LỤC A: CẤU TRÚC MODULE ĐỀ XUẤT

## A.1 Frontend ReactJS + Vite

**Cấu trúc thư mục đề xuất:**

```text
src/
├── app/                 # store, router, providers
├── assets/
├── components/          # component dùng chung
├── features/
│   ├── auth/
│   ├── products/
│   ├── cart/
│   ├── orders/
│   ├── pos/
│   ├── inventory/
│   └── reports/
├── layouts/             # CustomerLayout, PosLayout, AdminLayout
├── pages/
├── services/            # axios client, API modules
├── hooks/
├── utils/
└── main.jsx
```

## A.2 Backend Spring Boot

```text
src/main/java/com/csoms/
├── config/              # Security, CORS, OpenAPI
├── controller/
├── dto/
│   ├── request/
│   └── response/
├── entity/
├── repository/
├── service/
│   └── impl/
├── mapper/              # MapStruct
├── security/            # JWT filter, UserDetails
├── exception/           # GlobalExceptionHandler
├── validation/
└── CsomsApplication.java
```

# PHỤ LỤC B: TIÊU CHÍ NGHIỆM THU TỔNG QUÁT

- Các chức năng F-01 đến F-20 hoạt động theo đúng quyền đã mô tả.
- Frontend ReactJS chạy bằng Vite, giao diện Tailwind CSS responsive và route được bảo vệ theo vai trò.
- Redux Toolkit quản lý trạng thái xác thực, giỏ hàng và dữ liệu nghiệp vụ chính.
- Backend Spring Boot cung cấp REST API, dùng Spring Data JPA và MySQL.
- Spring Security + JWT chặn truy cập trái phép; Bean Validation trả lỗi trường rõ ràng.
- Entity không được trả trực tiếp ra API; DTO được ánh xạ bằng MapStruct.
- Lombok được dùng hợp lý, không gây vòng lặp toString/equals ở Entity quan hệ.
- Tạo đơn, thanh toán và cập nhật kho đảm bảo transaction và không tạo dữ liệu dở dang.
- Các API danh sách hỗ trợ phân trang; lỗi được xử lý bởi GlobalExceptionHandler.
- Có test cho service tính giá, khuyến mãi, trạng thái đơn, phân quyền và validation.
