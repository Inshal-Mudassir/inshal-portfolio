
import type { Metadata } from "next";

import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";

import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";

import "@fontsource/dm-mono/400.css";
import "@fontsource/dm-mono/500.css";

import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  metadataBase: new URL("https://inshal.site"),
  title: "Inshal — Full-Stack Developer",
  description:
    "Inshal builds modern web applications, developer tools, and practical digital products.",
  openGraph: {
    title: "Inshal — Full-Stack Developer",
    description: "Building digital experiences. Turning ideas into reality.",
    url: "https://inshal.site",
    siteName: "Inshal",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Inshal — Full-Stack Developer",
    description: "Developer building modern digital experiences.",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{const t=localStorage.getItem('inshal-theme');document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){}`,
          }}
        />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}