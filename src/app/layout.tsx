import "./globals.css";
import { Providers } from "../providers";

export const metadata = {
  title: "My App",
  description: "Next.js + Redux Toolkit Example",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
