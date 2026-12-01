// Root layout is intentionally style-free: each route group imports its own CSS
// so the original-page styles (track detail pages) never collide with the home styles.
export const metadata = {
  title: 'Portfolio Camp for TCAS 1 | Hamster Hub',
  description: 'เตรียมตัวเข้ารอบพอร์ต ใน 3 วัน วันที่ 4–6 ธันวาคม 2569 ออนไลน์ผ่าน Discord',
};
export const viewport = { themeColor: '#000000' };

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: the original page script adds a "js" class to <html>.
    <html lang="th" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
