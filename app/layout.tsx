import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Robot Avatar Playground",
  description: "A playful site where users can interact with a robot avatar"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
