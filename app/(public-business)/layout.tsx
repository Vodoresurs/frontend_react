import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import Header from '@/components/Header/HeaderBusiness';
import Footer from '@/components/Footer/Footer';
import { CityProvider } from '@/app/providers/CityProvider'
import "../globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: "400"
});

export const metadata: Metadata = {
  title: "Бизнес на поверке счётчиков под ключ",
  description: "Поверка водосчетчиков на дому. Помощь с аккредитацией, поставка оборудования.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body className={`${roboto.className} dark:bg-gray-800 dark:text-white`}>
        <CityProvider>
          <Header />
          {children}
          <Footer />
        </CityProvider>
      </body>
    </html>
  );
}
