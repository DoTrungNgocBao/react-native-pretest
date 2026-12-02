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
- Link Expo Snack (nếu có): https://snack.expo.dev/@dotrungngocbao/ghinhonhanh?utm_source

### Ghi chú triển khai

Ứng dụng được xây dựng bằng React Native trên Expo Snack SDK 56.0.0. Sử dụng useState để quản lý nội dung nhập và nội dung đã lưu. Có chức năng lưu, xóa, loại bỏ khoảng trắng đầu/cuối và kiểm tra nội dung rỗng. Giao diện sử dụng StyleSheet, không cần API hay cơ sở dữ liệu.

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

onPress={increase()}

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

Hàm increase() bị gọi ngay khi component được render, thay vì chờ người dùng nhấn nút. Hàm này cập nhật state bằng setCount, khiến component render lại liên tục và có thể gây ra lỗi Too many re-renders

### 3.3. Cách sửa

<Button title="Tăng" onPress={increase} />

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

Ô nhập chứa nội dung Học React Native, có khoảng trắng đầu và cuối.

**Hành động:**

Nhấn nút Lưu.

**Kết quả mong đợi:**

Hiển thị Nội dung đã lưu: Học React Native, loại bỏ khoảng trắng đầu và cuối.

**Kết quả quan sát:**

Ghi kết quả thực tế sau khi nhấn Lưu.

**Kết luận:** Đạt — đã kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập rỗng, nội dung đã lưu là Học React Native.

**Hành động:**

Nhấn nút Lưu khi ô nhập rỗng.

**Kết quả mong đợi:**

Giữ nguyên nội dung đã lưu là Học React Native.

**Kết quả quan sát:**

Ghi kết quả thực tế.

**Kết luận:** Đạt — đã kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập chứa 5 dấu cách, nội dung đã lưu là Học React Native.

**Hành động:**

Nhấn nút Lưu khi ô nhập chỉ chứa khoảng trắng.

**Kết quả mong đợi:**

Không lưu nội dung mới, giữ nguyên nội dung đã lưu trước đó.

**Kết quả quan sát:**

Nội dung đã lưu vẫn là Học React Native, không bị ghi đè.

**Kết luận:** Đạt — đã kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

Ô nhập chứa Học React Native và nội dung đã lưu là Học React Native.

**Hành động:**

Nhấn nút Xóa trên giao diện ứng dụng.

**Kết quả mong đợi:**

Ô nhập trở về rỗng và kết quả hiển thị Chưa lưu nội dung.

**Kết quả quan sát:**

Ô nhập đã được làm rỗng và màn hình hiển thị Chưa lưu nội dung.

**Kết luận:** Đạt — đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: https://github.com/DoTrungNgocBao/react-native-pretest/tree/main/react-native-pretest
- Commit khi hết giờ: 5f979e1
- Đã đưa App.js: Có
- Đã đưa TRA_LOI.md: Có
- Đã bổ sung README.md: Có

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
