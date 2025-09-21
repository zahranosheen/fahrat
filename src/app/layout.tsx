import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Blossom Flower Shop",
  description: "Beautiful flowers for every occasion 🌸",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-pink-50 text-gray-800 flex flex-col min-h-screen">
        {/* ✅ Header / Navbar */}
        <header className="bg-pink-600 text-white shadow-md">
          <nav className="max-w-6xl mx-auto flex justify-between items-center p-4">
            <h1 className="text-2xl font-bold">🌸 Blossom Shop</h1>
            <div className="space-x-6">
              <Link href="/" className="hover:text-yellow-200">
                Home
              </Link>
              <Link href="/about" className="hover:text-yellow-200">
                About
              </Link>
              <Link href="/contact" className="hover:text-yellow-200">
                Contact
              </Link>
            </div>
          </nav>
        </header>

        {/* ✅ Page Content */}
        <main className="flex-grow">{children}</main>

        {/* ✅ Footer */}
        <footer className="bg-pink-700 text-white text-center p-4">
          <p>© {new Date().getFullYear()} Blossom Flower Shop. All rights reserved.</p>
          <p className="text-sm">Made with 💖 by Your Name</p>
        </footer>
      </body>
    </html>
  );
}
