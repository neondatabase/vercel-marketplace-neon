import type { Metadata } from "next";
import { ThemeProvider } from "@/components/themes/provider"
import "./globals.css";
import { inter } from "./fonts";

const vercelHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const metadataBase = new URL(
  "/",
  process.env.BETTER_AUTH_URL ||
    (vercelHost
      ? `https://${vercelHost}`
      : `http://localhost:${process.env.PORT ?? 3000}`),
);
const title = "Vercel with Neon Postgres | Next.js template";
const description =
  "Deploy a Next.js app on Vercel with Neon Postgres from the Vercel Marketplace and check the database connection on the homepage.";
const image = {
  url: "/social.png",
  width: 1200,
  height: 630,
  alt: "A Vercel deployment connected to Neon Postgres.",
};

export const metadata: Metadata = {
  metadataBase,
  title,
  description,
  openGraph: {
    type: "website",
    url: "/",
    title,
    description,
    images: [image],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
