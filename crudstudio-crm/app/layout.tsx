// The CRM screen itself is served by app/route.ts; this layout only covers Next.js system pages.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
