import type { Metadata } from 'next';
import './globals.css';
import './globals.scss';

export const metadata: Metadata = {
  title: '刘宇阳 · 一个平凡却炽热的人',
  description: '刘宇阳 — 前端工程师 / 开源作者 / ThriveX 创造者。热爱是所有的理由与解释。',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
