import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'DailyFit Habits',
  description: '運動習慣助手，智慧儲存 YouTube 並每日提醒。'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
