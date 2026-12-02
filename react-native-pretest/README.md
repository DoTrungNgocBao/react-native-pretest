# BÀI KIỂM TRA REACT NATIVE – GHI NHỚ NHANH

## 1. Giới thiệu bài tập

- Môn học: Lập trình React Native.
- Bài kiểm tra: React Native Pre-test E1-A.
- Tên ứng dụng: Ghi nhớ nhanh (GhiNhoNhanh).
- Môi trường thực hiện: Expo Snack.
- Ngôn ngữ lập trình: JavaScript.
- Expo SDK: 56.0.0.

Ứng dụng Ghi nhớ nhanh giúp người dùng nhập, lưu và xóa nội dung ghi chú. Thông qua bài tập này, em vận dụng các kiến thức cơ bản về component, state, xử lý sự kiện và thiết kế giao diện trong React Native.

## 2. Đường dẫn bài tập

- Đề kiểm tra: https://hoctructuyencntt.github.io/react-pretest/index.html
- Expo Snack: https://snack.expo.dev/@dotrungngocbao/5656e8
- GitHub: https://github.com/DoTrungNgocBao/react-native-pretest

## 3. Mục tiêu bài tập

- Biết sử dụng các component cơ bản trong React Native.
- Sử dụng useState để quản lý dữ liệu.
- Xử lý sự kiện khi người dùng nhấn nút.
- Kiểm tra và xử lý dữ liệu nhập.
- Thiết kế giao diện đơn giản, dễ sử dụng.
- Phát hiện, phân tích và sửa lỗi chương trình.
- Thực hiện các ca kiểm thử chức năng của ứng dụng.

## 4. Chức năng của ứng dụng

### 4.1. Nhập nội dung

Người dùng nhập nội dung cần ghi nhớ thông qua TextInput. Nội dung được cập nhật theo thao tác nhập của người dùng và quản lý bằng state.

### 4.2. Lưu nội dung

Khi nhấn nút Lưu, chương trình sử dụng trim() để loại bỏ khoảng trắng ở đầu và cuối chuỗi.

Nếu nội dung hợp lệ, chương trình hiển thị:

**Nội dung đã lưu: giá trị vừa nhập**

Nếu ô nhập rỗng hoặc chỉ chứa khoảng trắng, chương trình không ghi đè nội dung đã lưu trước đó.

### 4.3. Xóa nội dung

Khi nhấn nút Xóa, chương trình làm rỗng ô nhập và nội dung đã lưu. Vùng kết quả trở về trạng thái:

**Chưa lưu nội dung**

### 4.4. Chức năng bổ sung

- Hiển thị số ký tự đang nhập.
- Tự động ẩn bàn phím sau khi lưu nội dung hợp lệ hoặc xóa.
- Thiết kế giao diện với màu xanh lá kết hợp nền màu kem.
- Sử dụng ScrollView để hỗ trợ hiển thị trên màn hình nhỏ.

## 5. Các thành phần sử dụng

| Thành phần | Công dụng |
|---|---|
| View | Bố trí các thành phần giao diện |
| Text | Hiển thị tiêu đề và kết quả |
| TextInput | Nhập nội dung ghi chú |
| TouchableOpacity | Tạo nút Lưu và Xóa |
| useState | Quản lý nội dung nhập và nội dung đã lưu |
| StyleSheet | Định dạng giao diện |
| Keyboard | Ẩn bàn phím |
| ScrollView | Hỗ trợ cuộn màn hình |
| StatusBar | Thiết lập thanh trạng thái |

## 6. Giải thích cách hoạt động

Ứng dụng sử dụng hai state:

- noiDung: Quản lý nội dung người dùng đang nhập.
- daLuu: Quản lý nội dung đã được lưu.

Hàm handleLuu thực hiện kiểm tra dữ liệu, loại bỏ khoảng trắng bằng trim() và cập nhật nội dung đã lưu nếu dữ liệu hợp lệ.

Hàm handleXoa thực hiện đặt lại cả hai state về chuỗi rỗng, đồng thời cập nhật lại giao diện.

Ứng dụng không sử dụng API, đăng nhập hoặc cơ sở dữ liệu. Nội dung ghi chú được quản lý bằng state trong thời gian ứng dụng hoạt động.

## 7. Phát hiện và sửa lỗi

Trong đoạn mã ở Phần 03 của đề kiểm tra, lỗi nằm ở cách truyền hàm xử lý sự kiện onPress.

Việc sử dụng onPress={increase()} khiến hàm được gọi ngay khi component render, có thể dẫn đến việc cập nhật state và render liên tục.

Cách sửa là sử dụng onPress={increase} để hàm chỉ được thực hiện khi người dùng nhấn nút.

Nội dung phân tích chi tiết được trình bày trong tập tin TRA_LOI.md.

## 8. Kiểm thử ứng dụng

| Ca kiểm thử | Nội dung kiểm thử | Kết quả mong đợi |
|---|---|---|
| T1 | Nhập nội dung hợp lệ và nhấn Lưu | Hiển thị nội dung đã lưu, loại bỏ khoảng trắng đầu và cuối |
| T2 | Nhấn Lưu khi ô nhập rỗng | Giữ nguyên nội dung đã lưu trước đó |
| T3 | Nhấn Lưu khi chỉ nhập khoảng trắng | Không ghi đè nội dung đã lưu |
| T4 | Nhấn nút Xóa | Làm rỗng ô nhập và hiển thị Chưa lưu nội dung |

Kết quả quan sát thực tế và kết luận của từng ca kiểm thử được ghi trong tập tin TRA_LOI.md.

## 9. Hình ảnh minh chứng

### 9.1. Kết quả lưu nội dung

Hình ảnh giao diện sau khi thực hiện thao tác lưu nội dung ghi chú.

![KetQua_Luu](evidence/KetQua_Luu.png)

### 9.2. Kết quả xóa nội dung

Hình ảnh giao diện sau khi thực hiện thao tác xóa. Ô nhập trở về trạng thái rỗng và vùng kết quả hiển thị Chưa lưu nội dung.

![KetQua_Xoa](evidence/KetQua_Xoa.png)

## 10. Hướng dẫn chạy ứng dụng

Bước 1: Truy cập đường dẫn Expo Snack:

https://snack.expo.dev/@dotrungngocbao/5656e8

Bước 2: Chọn chế độ Web để chạy ứng dụng.

Bước 3: Nhập nội dung cần ghi nhớ.

Bước 4: Nhấn nút Lưu để hiển thị kết quả.

Bước 5: Nhấn nút Xóa để làm rỗng nội dung.

Ứng dụng sử dụng các thành phần có sẵn của React Native nên không cần cài đặt thêm thư viện bên ngoài.

## 11. Cấu trúc bài nộp

| Tập tin hoặc thư mục | Nội dung |
|---|---|
| App.js | Mã nguồn ứng dụng Ghi nhớ nhanh |
| TRA_LOI.md | Câu trả lời các phần của bài kiểm tra |
| README.md | Mô tả ứng dụng và hướng dẫn chạy |
| evidence/KetQua_Luu.png | Ảnh minh chứng chức năng Lưu |
| evidence/KetQua_Xoa.png | Ảnh minh chứng chức năng Xóa |

## 12. Kết luận

Qua bài tập này, em hiểu rõ hơn cách sử dụng state để quản lý dữ liệu, xử lý sự kiện nút bấm và cập nhật giao diện trong React Native. Bài tập cũng giúp em rèn luyện kỹ năng kiểm tra dữ liệu nhập, phân tích lỗi và thực hiện kiểm thử ứng dụng.
