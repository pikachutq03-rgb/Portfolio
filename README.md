# Portfolio — Pham Thanh Nam

Trang portfolio tĩnh (HTML + CSS + JS thuần, không cần cài đặt hay build).
Mở `index.html` bằng trình duyệt là xem được.

## Cấu trúc thư mục

```
MyPortfolio/
├── index.html               Trang chủ (lưới dự án)
├── contact.html             Trang liên hệ
├── 2-buns.html              ┐
├── fallen-starblade.html    │
├── virgils-yamato.html      │
├── bathing-ducks.html       │
├── cozy-kitchen.html        │ Mỗi dự án một trang
├── sa-10-grumble.html       │
├── birth-day.html           │
├── bedroom-in-book.html     │
├── cat-in-pot.html          │
├── vo-cheo-thi-mau.html     ┘
│
├── assets/
│   ├── css/
│   │   ├── base.css         Màu, font, sidebar, con trỏ — dùng cho MỌI trang
│   │   ├── home.css         Chỉ trang chủ
│   │   ├── contact.css      Chỉ trang liên hệ
│   │   └── project.css      Mọi trang dự án (bố cục ảnh, lightbox, thanh so sánh…)
│   ├── js/
│   │   ├── site.js          Con trỏ chuột — mọi trang
│   │   ├── home.js          Nút Menu trên điện thoại, hiệu ứng lưới ảnh
│   │   ├── contact.js       Form liên hệ (mở ứng dụng email với thư điền sẵn)
│   │   └── project.js       Lightbox, hiện dần khi cuộn, thanh so sánh wireframe/render
│   ├── images/
│   │   ├── <tên-dự-án>/     Ảnh (WebP) + video của từng dự án
│   │   └── og-cover.jpg     Ảnh hiện khi chia sẻ link lên Facebook/Zalo/LinkedIn
│   └── favicon.svg          Biểu tượng trên tab trình duyệt
│
├── _ca-nhan/                KHÔNG đưa lên web: CV, ảnh đại diện, file gốc
└── _luu-tru/                KHÔNG đưa lên web: code cũ, template, công cụ cũ
```

Muốn đổi màu hay font cho cả site: sửa một chỗ trong `assets/css/base.css` (khối `:root`).

## Thêm một dự án mới

1. Tạo thư mục `assets/images/ten-du-an/` và chép ảnh vào. Đặt tên file không dấu, không dấu cách
   (ví dụ `render-1.webp`), vì GitHub Pages phân biệt chữ hoa/thường.
   **Đừng dùng PNG gốc từ Blender** (mỗi ảnh 3–14 MB). Đổi sang WebP trước, ví dụ bằng https://squoosh.app
   (chọn WebP, quality ~85, cạnh dài tối đa 2400px). Ảnh cho lưới trang chủ làm thêm một bản nhỏ
   `ten-anh-thumb.webp` (cạnh dài 1200px). Ảnh gốc PNG cất ở ngoài thư mục web.
   Ghi `width` và `height` (kích thước thật của ảnh) vào thẻ `<img>` để trang không bị giật khi ảnh tải,
   và thêm `loading="lazy"` cho các ảnh không nằm ở đầu trang.
2. Sao chép một trang dự án có sẵn (ví dụ `bathing-ducks.html`) thành `ten-du-an.html`, rồi sửa:
   - `<title>`, các thẻ `<meta name="description">` / `og:...`,
   - các ô thông tin trong `project-meta` (Project, Year, Category, Tools, Tags),
   - khối `project-intro` ở đầu `images-stack` (dòng năm · thể loại · công cụ, tên, mô tả),
   - phần ảnh trong `<section class="images-stack">` (các kiểu bố cục được ghi chú ở đầu mục
     "BỐ CỤC ẢNH" trong `assets/css/project.css`),
   - link Prev / Next và khối "Next Project" ở cuối trang.
3. Ở `index.html`: thêm một ô `<a class="gallery-item" ...>` vào lưới và một dòng vào menu bên trái.
4. Sửa link Prev / Next của hai trang đứng trước và sau dự án mới.

Mọi trang dự án có `class="mobile-1col"` trên `<body>` để ảnh xếp 1 cột trên điện thoại.
Bỏ class này nếu muốn giữ 2 cột.

Form liên hệ không cần máy chủ: bấm nút sẽ mở ứng dụng email của người xem với thư điền sẵn,
gửi tới địa chỉ ghi ở đầu `assets/js/contact.js`.

Thẻ `og:image` trỏ tới `https://pikachutq03-rgb.github.io/Portfolio/...`. Nếu đổi tên miền, sửa lại ở mọi trang.

## Đưa lên web (GitHub Pages)

Chỉ cần đưa lên: các file `.html` ở thư mục gốc và thư mục `assets/`.
Không đưa `_ca-nhan/` và `_luu-tru/`.
