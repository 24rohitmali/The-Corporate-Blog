module.exports = [
"[project]/app/layout.tsx [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {

```tsx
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
        {/* Mobile Responsive */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* SEO */}
        <meta name="description" content="Fast SEO optimized blogging platform" />

        {/* Open Graph (for link sharing WhatsApp / Facebook) */}
        <meta property="og:title" content="TCB Blog Platform" />
        <meta property="og:description" content="Fast SEO optimized blogging platform" />
        <meta property="og:image" content="/images/front.jpg" />
        <meta property="og:type" content="website" />
      </head>

      <body>
        {children}

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXX"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`;
window.dataLayer = window.dataLayer || [];
function gtag() {
    dataLayer.push(arguments);
}
gtag('js', new Date());
gtag('config', 'G-XXXX');
`}
        </Script>

      </body>
    </html>
  );
}
```;
}),
];

//# sourceMappingURL=app_layout_tsx_271801d7._.js.map