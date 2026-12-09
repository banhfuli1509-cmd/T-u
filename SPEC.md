# SPECIFICATION: WEBSITE TÀU DI SẢN HÀ NỘI 5 CỬA Ô (THE HANOI TRAIN)

> **Tài liệu nguồn (Single Source of Truth):** `tau_di_san_ha_noi_5_cua_o.txt`  
> **Nguyên tắc tối thượng:** Toàn bộ số liệu, tên toa, sức chứa, lộ trình, giá vé và chính sách phải bám sát 100% tài liệu nguồn. Tuyệt đối không tự bịa thông tin.

---

## 1. TỔNG QUAN & MỤC TIÊU SẢN PHẨM

- **Tên dự án:** The Hanoi Train — Tàu di sản Hà Nội 5 Cửa Ô.
- **Mục tiêu:** Xây dựng Landing Page giới thiệu trải nghiệm và hỗ trợ ước tính/đặt vé trực tuyến cho đoàn tàu du lịch văn hóa 2 tầng kết nối hành trình *Thăng Long – Kinh Bắc* (Hà Nội ↔ Bắc Ninh).
- **Đối tượng mục tiêu:** Khách du lịch nội địa & quốc tế, gia đình, nhóm bạn yêu thích văn hóa – lịch sử Hà Nội, trải nghiệm cuối tuần.
- **Định hướng trải nghiệm:** Mobile-first, tải nhanh, kể chuyện bằng thị giác (visual storytelling), tối ưu hóa luồng chuyển đổi từ *Khám phá* → *Chọn toa & Tính giá* → *Đặt vé*.

---

## 2. TECH STACK & KIẾN TRÚC THƯ MỤC

- **Framework:** Next.js (App Router) + TypeScript *(hoặc React + Vite + TypeScript nếu dự án hiện tại đang dùng Vite)*.
- **Styling:** Tailwind CSS.
- **Icons:** `lucide-react`.
- **Quản lý dữ liệu:** Tách biệt toàn bộ nội dung tĩnh vào file `src/data/trainData.ts` để dễ bảo trì và cập nhật giá/lịch chạy.

### Cấu trúc thư mục đề xuất:
```text
src/
├── app/ (hoặc pages/)
│   ├── layout.tsx         # Font chữ, Metadata SEO
│   └── page.tsx           # Trang chủ lắp ráp các section
├── components/
│   ├── Navbar.tsx         # Thanh điều hướng cố định + CTA Đặt vé
│   ├── Hero.tsx           # Banner mở đầu + Thông số nhanh
│   ├── CarriagesSection.tsx # Tabs khám phá 5 Toa Cửa Ô + Toa Check-in
│   ├── ItinerarySection.tsx # Timeline hành trình 3,5 giờ + Lịch chạy
│   ├── PricingCalculator.tsx # Bảng giá + Công cụ ước tính chi phí
│   ├── BookingForm.tsx    # Form đặt vé / tư vấn nhanh
│   ├── PolicyFaq.tsx      # Accordion chính sách hoàn hủy & lưu ý
│   └── Footer.tsx         # Kênh đặt vé chính thức & địa chỉ
├── data/
│   └── trainData.ts       # Dữ liệu chuẩn hóa từ tau_di_san_ha_noi_5_cua_o.txt
└── types/
    └── index.ts           # TypeScript Interfaces
```

---

## 3. DESIGN SYSTEM (PHONG CÁCH DI SẢN INDOCHINE TỐI GIẢN)

### Bảng màu (Color Palette)
- **Nền chính (Warm Paper / Ivory):** `#F9F6F0` (tạo cảm giác giấy dó/hoài niệm, dịu mắt).
- **Nền phụ (Soft Sand):** `#EFE9DD` (dùng cho card hoặc section xen kẽ).
- **Màu chủ đạo (Heritage Lacquer / Đỏ son trầm):** `#6B1D1D` (CTA chính, điểm nhấn di sản).
- **Màu nhấn (Antique Brass / Vàng đồng):** `#C59B5F` (viền trang trí, badge VIP, icon).
- **Màu bổ trợ (Indochine Jade / Xanh rêu):** `#2E4A3B` (trạng thái thành công, tag trải nghiệm).
- **Màu chữ chính (Charcoal Ink):** `#1F1D1A`.
- **Màu chữ phụ (Muted Earth):** `#5C564E`.

### Typography (Hỗ trợ đầy đủ tiếng Việt)
- **Tiêu đề (Editorial Serif):** `Playfair Display` hoặc `Lora` (weight 600–700).
- **Nội dung & UI (Clean Sans-serif):** `Be Vietnam Pro` (weight 400–600).

### Nguyên tắc UI
- Bo góc tinh tế (`rounded-lg` hoặc `rounded-xl`), viền mảnh (`border-[#C59B5F]/30`).
- Khoảng thở rộng rãi giữa các section (`py-16 md:py-24`).
- Ảnh placeholder sử dụng tỷ lệ chuẩn (`aspect-[16/9]` cho Hero, `aspect-[4/3]` cho các toa tàu) với thẻ `alt` mô tả rõ ràng để dễ thay ảnh thực tế sau này.

---

## 4. CHI TIẾT CÁC KHỐI CHỨC NĂNG (SECTIONS)

### 4.1. Navbar (Sticky Header)
- **Trái:** Logo chữ *The Hanoi Train* / *Hà Nội 5 Cửa Ô*.
- **Giữa:** Menu neo: `5 Toa Cửa Ô` | `Hành trình` | `Bảng giá` | `Chính sách`.
- **Phải:** Link gọi nhanh Hotline `1900 2695` + Nút CTA `Đặt vé ngay` (cuộn xuống `#booking`).

### 4.2. Hero Section
- **Eyebrow:** `HÀNH TRÌNH THĂNG LONG – KINH BẮC`
- **Tiêu đề chính:** `Tàu Di Sản Hà Nội 5 Cửa Ô`
- **Mô tả ngắn:** Đoàn tàu du lịch văn hóa 2 tầng đầu tiên tái hiện ký ức Hà Nội xưa — kết nối Ga Hà Nội, Cầu Long Biên và miền Quan họ Bắc Ninh.
- **3 Thông số nổi bật (Badges):**
  1. `3,5 giờ khứ hồi` (Ga Hà Nội ↔ Ga Từ Sơn)
  2. `2 chuyến/ngày` (Sáng 08:00 | Chiều 13:30)
  3. `Từ 550.000đ/vé` (Trọn gói ăn nhẹ & tham quan)
- **CTA:** `Đặt vé ngay` (Primary) & `Khám phá 5 toa tàu` (Secondary).

### 4.3. Khám phá 5 Toa Cửa Ô (`#carriages`)
- Thiết kế dạng **Interactive Tabs** (5 tab cho 5 toa + 1 badge/note giới thiệu Toa Check-in ở cuối tàu).
- Khi chọn từng toa, hiển thị:
  - Tên toa, phong cách kiến trúc, tổng sức chứa, nhãn `VIP` (riêng Ô Chợ Dừa).
  - Phân bổ chi tiết theo 3 tầng (Tầng 1, Tầng xép, Tầng 2) kèm chủ đề & số ghế:
    1. **Ô Cầu Dền (64 ghế):** Hà Nội thời bao cấp. Tầng 1: *Ngõ nhỏ, phố nhỏ* (24) | Tầng xép: *Hồ Tây lộng gió* (6) | Tầng 2: *Hồ Tây lộng gió* (34).
    2. **Ô Quan Chưởng (65 ghế):** Đông Dương & ẩm thực. Tầng 1: *Bia kèm lạc* (25) | Tầng xép: *Phở Hà Nội* (10) | Tầng 2: *Phở Hà Nội* (30).
    3. **Ô Cầu Giấy (58 ghế):** Ký ức nhiều thời kỳ. Tầng 1: *Hà Nội không vội* (24) | Tầng xép: *Cốm làng Vòng* (10) | Tầng 2: *Cốm làng Vòng* (24).
    4. **Ô Chợ Dừa — VIP (44 ghế):** Tân cổ điển, phồn hoa Hà Nội xưa. Chủ đề xuyên suốt *Hà Nội mùa thu*: Tầng 1 (18) | Tầng xép (10) | Tầng 2 (16).
    5. **Ô Đống Mác (56 ghế):** Khu tập thể cũ & nghệ thuật dân gian. Tầng 1 (20) | Tầng xép (12) | Tầng 2 (24).
  - Khung **Gợi ý chọn chỗ**:
    - Tiết kiệm: Tầng 1 toa thường (550k).
    - Ngắm cảnh đẹp: Tầng 2 toa thường (650k).
    - Riêng tư nhóm nhỏ: Tầng xép (6–12 ghế).
    - Rộng rãi, sang trọng: Toa VIP Ô Chợ Dừa (750k).

### 4.4. Hành trình 3,5 giờ & Lịch chạy (`#itinerary`)
- **Khối Lịch chạy:**
  - Chuyến sáng: `08:00 – 11:30` (đón khách từ 07:30).
  - Chuyến chiều: `13:30 – 17:00` (đón khách từ 13:00).
  - Ngày chạy: Thứ 7 & Chủ Nhật cố định | **Thứ 2 nghỉ cố định** | Thứ 3 – Thứ 6 linh hoạt theo đợt.
- **Timeline trực quan (5 chặng):**
  1. **Ga Hà Nội (120 Lê Duẩn):** Đón khách tại Cửa 1C (sảnh Bắc), làm thủ tục lên tàu.
  2. **Ga Long Biên (Dừng ~20 phút):** Tham quan nhà ga hơn 100 năm tuổi, check-in bên Cầu Long Biên.
  3. **Trải nghiệm trên tàu (qua Gia Lâm – Yên Viên):** Thưởng thức set đồ ăn nhẹ theo mùa miễn phí, nghe kể chuyện lịch sử & giao lưu âm nhạc truyền thống.
  4. **Ga Từ Sơn → Đền Đô (Bắc Ninh):** Xe trung chuyển miễn phí 2 chiều. Dâng hương 8 vị vua triều Lý, nghe Quan họ tại Thủy Đình, trải nghiệm làm tranh Đông Hồ, gói bánh Phu Thê, thưởng thức đặc sản (bánh tẻ, nem Bùi).
  5. **Quay về Ga Hà Nội:** Kết thúc hành trình 3,5 giờ.

### 4.5. Bảng giá & Công cụ Ước tính vé (`#pricing`)
- **Bảng giá niêm yết trọn gói:**
  - Toa thường — Tầng 1: `550.000 VNĐ`
  - Toa thường — Tầng xép & Tầng 2: `650.000 VNĐ`
  - Toa VIP (Ô Chợ Dừa) — Đồng hạng: `750.000 VNĐ`
- **Công cụ tính tạm tính (Interactive Calculator):**
  - Chọn Hạng vé (550k / 650k / 750k).
  - Nhập số lượng:
    - Người lớn (100% giá vé).
    - Trẻ em từ 3 đến dưới 8 tuổi (Giảm 10%).
    - Người cao tuổi ≥60 tuổi / Đối tượng chính sách (Giảm 5%).
    - Trẻ em dưới 3 tuổi (Miễn phí khi ngồi chung — tối đa 1 trẻ/người lớn; hiển thị cảnh báo nếu số trẻ <3 tuổi vượt quá số người lớn).
  - Tự động tính tổng tiền theo thời gian thực + Nút `Chuyển sang đặt vé` (tự động điền thông số đã chọn xuống Form đặt vé).

### 4.6. Form Đặt vé / Giữ chỗ nhanh (`#booking`)
- **Các trường dữ liệu:**
  - Ngày khởi hành (Date picker: hiển thị cảnh báo nếu người dùng chọn **Thứ 2** vì tàu nghỉ cố định).
  - Chọn chuyến: `Chuyến sáng (08:00)` / `Chuyến chiều (13:30)`.
  - Chọn Toa mong muốn (Dropdown 5 toa) & Tầng ghế (nếu chọn Toa VIP tự động khóa đồng hạng 750k).
  - Số lượng hành khách (đồng bộ từ bộ tính giá nếu có).
  - Họ tên, Số điện thoại, Email, Ghi chú.
- **Xử lý Submit (Client-side cho Phase 1–2):**
  - Validate đầy đủ các trường bắt buộc và định dạng SĐT Việt Nam.
  - Hiển thị Modal xác nhận tóm tắt đơn đặt chỗ + hướng dẫn hoàn tất qua kênh chính thức (`hanoitrain.vn` hoặc Hotline `1900 2695`).

### 4.7. Chính sách & Lưu ý (`#policy`)
- Thiết kế dạng **Accordion** gọn gàng:
  1. **Chính sách hoàn/hủy & đổi tên:** Trước 15 ngày (phí 10%), trước 7 ngày (phí 20%), trước 72 giờ (phí 30%), trong vòng 72 giờ (không hoàn vé). Đổi tên trước 12 giờ: phí 50.000đ (không đổi ngày/lịch trình).
  2. **Chính sách ưu đãi trẻ em & người cao tuổi:** Chi tiết các mức miễn/giảm và yêu cầu giấy tờ.
  3. **Quy định check-in & hành lý:** Có mặt tại Cửa 1C (sảnh Bắc, Ga Hà Nội) trước 15–30 phút; bắt buộc mang CCCD/Hộ chiếu bản gốc; không mang thức ăn/đồ uống ngoài, thú cưng hoặc vật phẩm cấm.

### 4.8. Footer
- Thông tin kênh đặt vé chính thức:
  - Website: `hanoitrain.vn`
  - Hotline: `1900 2695`
  - Địa chỉ mua trực tiếp: Quầy vé số 12 – Ga Hà Nội (120 Lê Duẩn, Hà Nội).

---

## 5. LỘ TRÌNH TRIỂN KHAI (PHASES)

- **Phase 1 (Nền tảng & UI tĩnh):** Khởi tạo cấu trúc, cài đặt Tailwind + Font chữ + Design System, xây dựng `trainData.ts`, hoàn thiện bố cục toàn bộ 8 section trên Desktop & Mobile.
- **Phase 2 (Tương tác & Logic):** Hoàn thiện Interactive Tabs 5 toa tàu, Công cụ tính giá vé (kèm logic kiểm tra trẻ <3 tuổi), Form đặt vé (kèm cảnh báo Thứ 2 và Modal xác nhận), Accordion FAQ.
- **Phase 3 (Tối ưu & Kiểm thử):** Kiểm tra responsive từ màn hình `375px` trở lên, tối ưu SEO metadata (OpenGraph, title, description tiếng Việt), kiểm tra tốc độ tải và zero console errors.

---

## 6. RÀNG BUỘC KỸ THUẬT CHO CLI AGENT

1. **Zero-bloat:** Không cài thêm thư viện UI nặng (như MUI, AntD) hay thư viện animation không cần thiết.
2. **Type-safe:** Sử dụng TypeScript strict, không dùng `any`.
3. **Ngôn ngữ:** 100% giao diện tiếng Việt có dấu chuẩn xác, văn phong lịch sự, trang trọng.
4. **An toàn Git:** Không tự ý chạy `git push` hoặc deploy khi chưa có lệnh xác nhận.
