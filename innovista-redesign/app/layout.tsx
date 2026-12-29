import type { Metadata, Viewport } from "next";
import { ScrollProgress } from "./components/motion-effects";
import { ThemeProvider } from "./components/theme-provider";
import { ChatWidget } from "./components/chatbot/chat-widget";
import { WhatsAppFloat } from "./components/whatsapp-float";
import "./globals.css";

export const metadata: Metadata = {
  title: "Innovista Solution | Digital Marketing for What's Next",
  description:
    "Thoughtful digital marketing for ambitious businesses. Build visibility, connect with your audience, and grow with purpose.",
  applicationName: "Innovista Solution",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.png", type: "image/png", sizes: "32x32" },
      { url: "/icon.png", type: "image/png", sizes: "1600x582" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "1600x582" }],
  },
  openGraph: {
    title: "Innovista Solution | Digital Marketing for What's Next",
    description:
      "Digital marketing for ambitious businesses ready to grow with purpose.",
    type: "website",
    images: [{ url: "/images/innovista-logo-light-full-1600w.png", width: 1600, height: 582 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/innovista-logo-light-full-1600w.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F6FA" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0D17" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script
          suppressHydrationWarning
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@type": "Organization",
              "@id": "/#organization",
              name: "Innovista Solution",
              logo: "/images/innovista-logo-light-full-1600w.png",
              url: "/",
            }),
          }}
        />
        <ThemeProvider>
          <ScrollProgress />
          {children}
          <ChatWidget />
          <WhatsAppFloat />
        </ThemeProvider>
      </body>
    </html>
  );
}
