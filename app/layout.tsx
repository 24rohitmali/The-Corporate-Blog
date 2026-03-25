import "../styles/globals.css";
import Script from "next/script";

export const metadata = {
  title: "TCB Blog Platform",
  description: "Fast SEO optimized blogging platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        <meta property="og:title" content="TCB Blog Platform" />
        <meta property="og:description" content="Fast SEO optimized blogging platform" />
        <meta property="og:image" content="/images/front.jpg" />
        <meta property="og:type" content="website" />
      </head>

      <body>
        {children}

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXX"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXX');
          `}
        </Script>

      </body>
    </html>
  );
}