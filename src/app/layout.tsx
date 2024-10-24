import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Eventify - Discover & Manage Amazing Events",
  description:
    "Eventify is your all-in-one event management platform. Discover upcoming events, purchase tickets, and create unforgettable experiences.",
  keywords: ["events", "tickets", "conferences", "festivals", "workshops"],
  authors: [{ name: "idirdev" }],
  openGraph: {
    title: "Eventify - Discover & Manage Amazing Events",
    description:
      "Your all-in-one event management platform. Discover, book, and manage events effortlessly.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
