import { ReactNode } from 'react';
import './globals.css';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';

export const metadata = {
  title: 'EcomInsha - Your One-Stop Shop',
  description: 'Discover amazing products at great prices',
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-100">
        <Navbar />
        <main className="pt-16 px-2">{children}</main>
        <Footer />
      </body>
    </html>
  );
}