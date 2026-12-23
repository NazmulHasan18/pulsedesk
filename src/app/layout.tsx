import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Provider from "@/Providers/Provider";
import { Toaster } from "@/components/ui/sonner";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PulseDesk — Live chat that answers itself",
  description:
    "Drop one script tag on your site and get real-time support chat with an AI that answers from your FAQs when you're offline, and drafts replies when you're not.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}>
        <Provider>
          {children}
          {/* <OfflineScreen></OfflineScreen> */}
          <Toaster />
        </Provider>
        <script
          src="https://pulsedesk-widget.vercel.app/widget.js"
          data-site-id="pd_918c25c9e4662855"
          async
        ></script>
      </body>
    </html>
  );
}
