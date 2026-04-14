# MindEnglish Landing Page

Landing page chính thức cho ứng dụng MindEnglish - Nền tảng học tiếng Anh online hàng đầu Việt Nam.

## 🚀 Tính năng

- ✅ Trang chủ với thiết kế hiện đại, responsive
- ✅ Giới thiệu về MindEnglish và cộng đồng
- ✅ Trang chính sách bảo mật (Privacy Policy)
- ✅ Trang hướng dẫn xóa tài khoản (Play Store requirement)
- ✅ Tối ưu SEO với Next.js 14
- ✅ Tailwind CSS cho styling
- ✅ TypeScript để đảm bảo type safety

## 📦 Công nghệ sử dụng

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: React Icons
- **Deployment**: Vercel, Netlify, hoặc các nền tảng khác

## 🛠 Cài đặt

1. Cài đặt dependencies:

```bash
npm install
# hoặc
yarn install
# hoặc
pnpm install
```

2. Chạy development server:

```bash
npm run dev
# hoặc
yarn dev
# hoặc
pnpm dev
```

3. Mở trình duyệt và truy cập [http://localhost:3001](http://localhost:3001)

## 📁 Cấu trúc thư mục

```
mindenglish-landing/
├── app/
│   ├── layout.tsx          # Layout chính
│   ├── page.tsx            # Trang chủ
│   ├── globals.css         # Global styles
│   ├── privacy-policy/     # Trang chính sách bảo mật
│   └── delete-account/     # Trang hướng dẫn xóa tài khoản
├── components/
│   ├── Navbar.tsx          # Navigation bar
│   ├── Hero.tsx            # Hero section
│   ├── Features.tsx        # Features section
│   ├── About.tsx           # About section
│   ├── Testimonials.tsx    # Testimonials section
│   ├── CTA.tsx             # Call-to-action section
│   └── Footer.tsx          # Footer
├── public/                 # Static files
└── README.md
```

## 🌐 Deployment

### Vercel (Khuyến nghị)

1. Push code lên GitHub
2. Import repository vào Vercel
3. Vercel sẽ tự động detect Next.js và deploy

### Netlify

1. Build command: `npm run build`
2. Publish directory: `.next`
3. Deploy

### Custom Server

```bash
npm run build
npm start
```

## 📝 Tùy chỉnh

### Thay đổi màu sắc

Chỉnh sửa `tailwind.config.ts` để thay đổi color scheme:

```typescript
colors: {
  primary: {
    // Thay đổi màu chính tại đây
  },
},
```

### Thay đổi nội dung

- **Trang chủ**: Chỉnh sửa các component trong thư mục `components/`
- **Chính sách bảo mật**: Chỉnh sửa `app/privacy-policy/page.tsx`
- **Hướng dẫn xóa tài khoản**: Chỉnh sửa `app/delete-account/page.tsx`

### Thêm trang mới

Tạo folder mới trong thư mục `app/`, ví dụ:

```
app/
└── new-page/
    └── page.tsx
```

## 🔗 Links quan trọng

- Website: https://mindenglish.vn
- Portal: https://app.mindenglish.vn
- Privacy Policy: https://mindenglish.vn/privacy-policy
- Delete Account: https://mindenglish.vn/delete-account

## 📱 Mobile App

Landing page này phục vụ cho ứng dụng mobile MindEnglish, đặc biệt có trang xóa tài khoản theo yêu cầu của Play Store.

## 📄 License

© 2026 MindEnglish. All rights reserved.

## 🤝 Đóng góp

Mọi đóng góp đều được chào đón! Vui lòng tạo issue hoặc pull request.

## 📧 Liên hệ

- Email: contact@mindenglish.vn
- Support: support@mindenglish.vn
