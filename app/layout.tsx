import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import Script from "next/script";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#000000",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://tmq.io.vn"),
  title: "Hơi Thở Hải Tặc - Game OnePiece Hít Một Hơi Là Ra Khơi",
  description: "Hơi Thở Hải Tặc - Game OnePiece Hít Một Hơi Là Ra Khơi",
  keywords: ["Hơi Thở Hải Tặc", "OnePiece", "Game"],
  manifest: "/manifest.json",
  openGraph: {
    title: "Đăng ký trước nhận quà",
    description: "Hơi Thở Hải Tặc - Game OnePiece Hít Một Hơi Là Ra Khơi",
    url: "/",
    siteName: "Đăng ký trước nhận quà",
    locale: "vi_VN",
    type: "website",
    images: [
      {
        url: "/static/images/share/share-1779327409.jpg",
        width: 1920,
        height: 1080,
        alt: "Đăng ký trước nhận quà",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Đăng ký trước nhận quà",
    description: "Hơi Thở Hải Tặc - Game OnePiece Hít Một Hơi Là Ra Khơi",
    images: ["/static/images/share/share-1779327409.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <Script id="gtm-script" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-WB3RZ72N');`}
        </Script>
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WB3RZ72N"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

