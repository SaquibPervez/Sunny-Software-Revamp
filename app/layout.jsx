import localFont from "next/font/local";
import "./globals.css";

const Quantify = localFont({
  src: "../public/fonts/Quantify.ttf",
  variable: "--font-quantify",
  display: "swap",
});

const Gilroy = localFont({
  src: '../public/fonts/Gilroy.otf',
  variable: '--font-gilroy',
  display: 'swap',
});

export const metadata = {
  title: "Web & App Agency",
  description: "Crafting Digital Experiences with Precision and Passion",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${Quantify.variable} ${Gilroy.variable} h-full antialiased scroll-smooth`}>
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}