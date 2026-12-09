# AGENTS.md — QUY TẮC VẬN HÀNH DỰ ÁN THE HANOI TRAIN

File này là quy tắc bắt buộc cho mọi AI Coding Agent / CLI làm việc trên repository này. Đọc kỹ toàn bộ trước khi chỉnh sửa bất kỳ file nào.

---

## 1. NGUỒN DỮ LIỆU CHUẨN (SINGLE SOURCE OF TRUTH)

- `tau_di_san_ha_noi_5_cua_o.txt`: Nguồn dữ liệu duy nhất về tên 5 toa tàu, sức chứa, chủ đề tầng, lộ trình, lịch chạy, giá vé (`550.000đ` / `650.000đ` / `750.000đ`), chính sách ưu đãi, hoàn hủy và thông tin liên hệ.
- `SPEC.md`: Đặc tả kiến trúc thư mục, Design System (Indochine tối giản), chi tiết 8 section và lộ trình 3 giai đoạn (Phases).
- **Cấm bịa dữ liệu (Zero Hallucination):** Tuyệt đối không tự thêm toa tàu, thay đổi giá vé, bịa giờ chạy, hoặc đổi thông tin liên hệ nếu người dùng chưa yêu cầu rõ ràng bằng văn bản.

---

## 2. QUY TẮC CODE & KIẾN TRÚC

- **Tech Stack:** Next.js (App Router) + TypeScript + Tailwind CSS + `lucide-react` (hoặc React + Vite nếu repo hiện tại đang dùng Vite).
- **Type-Safe tuyệt đối:** Bật TypeScript `strict`, cấm dùng `any`, định nghĩa đầy đủ interface trong `src/types/index.ts`.
- **Tách dữ liệu khỏi UI:** Toàn bộ dữ liệu tĩnh (5 toa, timeline, bảng giá, FAQ) phải nằm trong `src/data/trainData.ts`, không hardcode rải rác trong component.
- **Zero-Bloat:** Không tự ý cài thêm thư viện UI nặng (MUI, AntD, Chakra...) hoặc thư viện animation thừa. Chỉ dùng Tailwind CSS và `lucide-react`.
- **Design System:** Tuân thủ đúng mã màu (`#F9F6F0`, `#EFE9DD`, `#6B1D1D`, `#C59B5F`, `#2E4A3B`, `#1F1D1A`, `#5C564E`) và font tiếng Việt (`Playfair Display`/`Lora` + `Be Vietnam Pro`) đã chốt trong `SPEC.md`.
- **Ngôn ngữ hiển thị:** 100% tiếng Việt có dấu chuẩn xác, văn phong trang trọng, lịch sự.
- **Responsive:** Bắt buộc hiển thị sạch sẽ từ màn hình mobile `375px` đến desktop.

---

## 3. QUY TRÌNH LÀM VIỆC (PHASE-GATED WORKFLOW)

- **Đọc trước khi làm:** Luôn kiểm tra cấu trúc thư mục hiện tại, `SPEC.md` và `tau_di_san_ha_noi_5_cua_o.txt` trước khi viết code.
- **Làm cuốn chiếu từng Phase:** Chỉ triển khai đúng Phase được giao. Hoàn thành xong phải dừng lại báo cáo và chờ người dùng duyệt trước khi sang Phase tiếp theo.
- **Tự kiểm tra (Self-Verification):** Trước khi báo cáo hoàn thành bất kỳ tác vụ nào, bắt buộc chạy lệnh kiểm tra build/typecheck (ví dụ: `npm run build` hoặc `npx tsc --noEmit`) và sửa sạch toàn bộ lỗi nếu có.
- **Báo cáo ngắn gọn:** Sau khi xong, liệt kê rõ:
  - Danh sách file đã tạo/chỉnh sửa.
  - Kết quả chạy build/typecheck.
  - Lệnh chạy local để người dùng kiểm tra.

---

## 4. AN TOÀN GIT & DEPLOY (HARD STOP)

- **CẤM TUYỆT ĐỐI** tự động chạy các lệnh sau khi chưa có xác nhận:
  - `git push`, `git push --force`
  - `git reset --hard`, `git clean -fd`
  - Các lệnh deploy lên production (`vercel --prod`, `netlify deploy --prod`, v.v.)
- **Điều kiện mở khóa:** Chỉ được phép thực hiện push/deploy khi người dùng nhập chính xác từ khóa `DUYỆT PUSH` trong phiên làm việc hiện tại.
- Được phép chạy các lệnh đọc/kiểm tra an toàn như `git status`, `git diff`, `npm run build`, `npm run lint`.

---

## 5. CHECKLIST TRƯỚC KHI BÀN GIAO MỖI PHASE

- [ ] Số liệu 5 toa tàu, giá vé, giờ chạy khớp 100% với `tau_di_san_ha_noi_5_cua_o.txt`.
- [ ] Không có lỗi TypeScript (`any = 0`) và `npm run build` thành công.
- [ ] Không có cảnh báo console hoặc vỡ layout ở màn hình mobile `375px`.
- [ ] Chưa thực hiện bất kỳ lệnh `git push` hoặc deploy nào.
