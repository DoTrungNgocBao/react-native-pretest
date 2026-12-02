# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: cd-cntt18a05
- Mã lớp: CD-CNTT18A
- Ngày thực hiện: 2026-12-02
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Đã xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

Đầu vào: Văn bản người dùng nhập.
Ban đầu: Chưa lưu nội dung.
Lưu: Hiển thị nội dung hợp lệ sau khi bỏ khoảng trắng đầu/cuối; giữ kết quả cũ nếu nội dung rỗng.
Xóa: Làm trống ô nhập và đưa kết quả về trạng thái ban đầu.

### 1.2. Các state và vai trò

name: Quản lý nội dung người dùng đang nhập.
savedContent Quản lý nội dung đã được lưu và hiển thị kết quả.

### 1.3. Luồng nhập / Lưu / Xóa

Khi nhập	onChangeText cập nhật name.
Khi nhấn Lưu	Dùng trim() để loại bỏ khoảng trắng đầu/cuối và kiểm tra dữ liệu trước khi cập nhật savedContent.
Khi nhấn Xóa	Đặt lại hai state về giá trị ban đầu.

### 1.4. Đầu vào không hợp lệ và cách xử lý

Tình huống không hợp lệ: Người dùng để trống ô nhập hoặc chỉ nhập khoảng trắng rồi nhấn Lưu.
Nguyên tắc xử lý: Kiểm tra nội dung sau khi dùng trim(). Nếu chuỗi rỗng thì không cập nhật dữ liệu đã lưu.

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): [Chưa trả lời]

### Ghi chú triển khai

[Chưa trả lời]

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

[Chưa trả lời]

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

[Chưa trả lời]

### 3.3. Cách sửa

[Chưa trả lời]

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

[Chưa trả lời]

**Hành động:**

[Chưa trả lời]

**Kết quả mong đợi:**

[Chưa trả lời]

**Kết quả quan sát:**

[Chưa trả lời]

**Kết luận:** [Chưa trả lời]

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

[Chưa trả lời]

**Hành động:**

[Chưa trả lời]

**Kết quả mong đợi:**

[Chưa trả lời]

**Kết quả quan sát:**

[Chưa trả lời]

**Kết luận:** [Chưa trả lời]

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

[Chưa trả lời]

**Hành động:**

[Chưa trả lời]

**Kết quả mong đợi:**

[Chưa trả lời]

**Kết quả quan sát:**

[Chưa trả lời]

**Kết luận:** [Chưa trả lời]

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

[Chưa trả lời]

**Hành động:**

[Chưa trả lời]

**Kết quả mong đợi:**

[Chưa trả lời]

**Kết quả quan sát:**

[Chưa trả lời]

**Kết luận:** [Chưa trả lời]

## THÔNG TIN NỘP BÀI

- GitHub repository: [Chưa trả lời]
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Chưa xác nhận
- Đã đưa TRA_LOI.md: Chưa xác nhận
- Đã bổ sung README.md: Chưa xác nhận

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
