# Ashworth – Landing Page Hãng Luật

Landing page giới thiệu hãng luật **Ashworth**, được xây dựng bằng React + CSS thuần, bám theo bố cục thiết kế "Modern Law Firm Website" (Dribbble).

## Công nghệ

- [Vite](https://vitejs.dev/) + [React 18](https://react.dev/)
- CSS tùy biến (không dùng framework CSS)
- Font: [Inter](https://fonts.google.com/specimen/Inter) (Google Fonts)

## Cấu trúc thư mục

```text
.
├─ index.html
├─ package.json
├─ vite.config.js
├─ public/
│  └─ images/          # Ảnh dùng cho hero, strip, stats, team, results
└─ src/
   ├─ main.jsx         # Điểm vào React
   ├─ App.jsx          # Các section của landing page
   └─ styles.css       # Toàn bộ style
```

## Chạy dự án

Yêu cầu: Node.js (khuyến nghị bản LTS).

```bash
npm install
npm run dev
```

Mở trình duyệt tại http://localhost:5173.

> Trên Windows PowerShell nếu gặp lỗi execution policy với `npm`, dùng `npm.cmd` thay cho `npm`.

## Build & preview

```bash
npm run build
npm run preview
```

## Các section chính

- Header / điều hướng
- Hero (tiêu đề, mô tả, ảnh toà án, thẻ cam kết)
- Giới thiệu dịch vụ pháp lý
- Dải ảnh hoạt động (photo strip)
- Thống kê kết quả
- Đội ngũ luật sư
- Kết quả / case highlights
- Footer (liên hệ, liên kết, disclaimer)

## Ghi chú về ảnh & nội dung

- Ảnh minh họa là ảnh **demo/thay thế** (nguồn: Wikimedia Commons và randomuser.me cho chân dung), không phải ảnh gốc của bản thiết kế thương mại.
- Nội dung/copy mang tính minh họa cho giao diện.
- Tham chiếu bố cục: https://dribbble.com/shots/27870175-Modern-Law-Firm-Website-UI-Design-Modern-Law-Firm-Landing-Page

## Giấy phép

Dự án phục vụ mục đích học tập/demo giao diện.
