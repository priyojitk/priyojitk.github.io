import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Priyojit Kharibam — Senior Software Engineer",
  description:
    "Senior Software Engineer with 6+ years building fault-tolerant Java & Spring Boot payment microservices, alongside full-stack web and Android applications.",
  openGraph: {
    title: "Priyojit Kharibam — Senior Software Engineer",
    description:
      "Senior Software Engineer with 6+ years building fault-tolerant Java & Spring Boot payment microservices, alongside full-stack web and Android applications.",
    url: "https://priyojitk.github.io/",
    siteName: "Priyojit Kharibam",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
