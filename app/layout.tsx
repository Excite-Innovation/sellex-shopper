import { ThemeProvider } from "@/components/theme-provider";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { inter } from "@/lib/fonts";
import { Toaster } from "@/components/ui/sonner";
import InstallPrompt from "@/components/install-prompt";
import Script from "next/script";
import { AppShell } from "@/components/app-shell";
import { ServiceWorkerBootstrap } from "@/components/service-worker-bootstrap";
import "./globals.css";

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

/* METADATA CONFIGURATION */
export const metadata: Metadata = {
  metadataBase: new URL("https://sellexbiz.vercel.app"),

  alternates: {
    canonical: "/",
  },

  title: {
    default: "Sellex Shopper - Discover Products and Shop Online",
    template: "%s | Sellex Shopper",
  },

  description:
    "Discover products from your favourite stores, explore exciting collections, and enjoy a seamless shopping experience with Sellex Shopper.",

  icons: {
    icon: "/logo-mark.svg",
    apple: [
      {
        url: "/icons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },

  appleWebApp: {
    capable: true,
    title: "Sellex Shopper",
    statusBarStyle: "default",
  },

  openGraph: {
    url: "/",
    title: "Sellex Shopper - Discover Products and Shop Online",
    description:
      "Explore products, discover stores, and enjoy a simple, convenient shopping experience.",
    siteName: "Sellex Shopper",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1248,
        height: 702,
        alt: "Sellex Shopper - Discover products and shop online",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    site: "@SellexCommerce",
    title: "Sellex Shopper - Discover Products and Shop Online",
    description:
      "Discover products, explore stores, and enjoy a seamless shopping experience with Sellex Shopper.",
    images: ["/opengraph-image.png"],
  },
};

/* VIEWPORT CONFIGURATION */
export const viewport = {
  themeColor: "#FFFFFF",
};

/* ROOT LAYOUT COMPONENT */
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <head>
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Sellex Shopper",
              url: "https://sellexbiz.vercel.app",
              description:
                "Discover products from your favourite stores, explore exciting collections, and enjoy a seamless shopping experience with Sellex Shopper.",
            }),
          }}
        />
      </head>

      <body>
        {/* Google Tag Manager */}
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-TMQ3DJ25"
          strategy="afterInteractive"
        />
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({
              'gtm.start': new Date().getTime(),
              event: 'gtm.js'
            });
          `}
        </Script>

        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <ServiceWorkerBootstrap />
          <AppShell>{children}</AppShell>
        </ThemeProvider>
        <Toaster />
        <InstallPrompt />
      </body>
    </html>
  );
}
