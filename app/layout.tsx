import type { Metadata, Viewport } from "next";
import { Archivo, EB_Garamond } from "next/font/google";
import { Footer } from "./components/Footer";
import { Frame } from "./components/Frame";
import { JsonLd } from "./components/JsonLd";
import { site } from "./lib/content";
import { siteSchema, siteUrl } from "./lib/seo";
import "./globals.css";

const garamond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["600"],
});

const defaultTitle = `${site.name}, ${site.discipline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s, ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    site.name,
    "fashion photographer",
    "portrait photographer",
    "editorial photography",
    ...(site.location ? [`photographer ${site.location.split(",")[0]}`] : []),
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { email: false, telephone: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${garamond.variable} ${archivo.variable}`}>
      <body className="min-h-svh">
        <JsonLd data={siteSchema()} />
        <Frame />
        {children}
        <Footer />
      </body>
    </html>
  );
}
