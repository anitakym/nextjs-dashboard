/*
 * @Author: anitak
 * @Date: 2025-08-21 15:34:02
 * @LastEditors: anitak
 * @LastEditTime: 2025-10-21 17:20:52
 * @Description: 描述信息
 */
import '@/app/ui/global.css';
import { inter } from '@/app/ui/fonts';
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
