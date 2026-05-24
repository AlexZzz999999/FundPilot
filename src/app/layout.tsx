import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "FundPilot",
  description: "Personal fund analysis MVP",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        <main className="shell">
          <nav className="nav">
            <Link href="/">
              <strong>FundPilot</strong>
            </Link>
            <div className="nav-links">
              <Link href="/funds">基金列表</Link>
              <Link href="/portfolio">持仓</Link>
              <Link href="/import">导入 CSV</Link>
            </div>
          </nav>
          {children}
        </main>
      </body>
    </html>
  );
}
