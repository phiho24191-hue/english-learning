# Business English B1–B2

Ứng dụng React gồm trang chủ và chín bài học. Unit 05 có bài riêng về hiện tại đơn và bài Comparisons theo giáo trình. Dùng Node.js 22.12+ hoặc Node.js 24 cùng npm.

## Phát triển

```sh
npm ci
npm run dev
```

Mở địa chỉ Vite in trong Terminal. Các tệp HTML ở thư mục gốc là điểm vào cho Vite.

## Bản ngoại tuyến và Vercel

```sh
npm run build
```

Mở trực tiếp `dist/index.html` để học ngoại tuyến. Mỗi trang trong `dist/` đã chứa React, nội dung, CSS và hình minh họa. Khi chia sẻ cả bộ bài, giữ các tệp cùng thư mục. Dùng `npm run preview` để thử qua HTTP.

Trên Vercel, dùng lệnh build `npm run build` và thư mục đầu ra `dist`. Khi triển khai thủ công, chỉ tải nội dung thư mục `dist` lên.

Google TTS cần mạng. Giọng dự phòng phụ thuộc vào trình duyệt và giọng đã cài. Tiến độ lưu trong localStorage theo trình duyệt và địa chỉ trang. Bản local và bản Vercel có vùng lưu khác nhau.

## Chỉnh sửa

- `src/data/catalog.jsx` chứa danh sách bài, đường dẫn và ảnh bìa.
- `src/data/` chứa nội dung, câu hỏi và ảnh từ vựng. Giữ nguyên thứ tự từ cũ vì tiến độ sử dụng chỉ số từ.
- `src/pages/` và `src/components/` chứa giao diện React và các chức năng dùng chung.
- `src/styles/` chứa CSS cho từng loại trang.
- Khi thêm bài mới, tạo một HTML ở thư mục gốc, một điểm vào JSX, dữ liệu bài và mục tương ứng trong danh sách. Chọn mã bài riêng để tránh trùng tiến độ.
