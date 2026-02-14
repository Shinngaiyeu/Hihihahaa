import "./globals.css";

export const metadata = {
  title: "Chậu Hoa Valentine 🌸 - Lời Chúc Yêu Thương",
  description: "Chậu hoa đào Valentine với những lời chúc yêu thương. Bấm vào mỗi bông hoa để nhận lời chúc riêng!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
