import localFont from "next/font/local";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { siteConfig } from "@/data/site";
import "./globals.css";

const Cottage = localFont({
  src: "../public/fonts/Cottage-MA0ln.otf",
  variable: "--font-cottage",
  display: "swap",
});

const Gilroy = localFont({
  src: "../public/fonts/Gilroy.otf",
  variable: "--font-gilroy",
  display: "swap",
});

export const metadata = {
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${Cottage.variable} ${Gilroy.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-primary bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300] focus:rounded-full focus:bg-[#0B0F19] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:ring-2 focus:ring-[#5CAEE0]"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
