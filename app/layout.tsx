import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";

const title = `${profile.name} · ${profile.descriptor.join(" · ")}`;
const description = `${profile.name}: ${profile.descriptor.join(", ")}. An interactive portfolio operating system with projects, experience and résumé.`;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } } : {}),
  title: { default: title, template: `%s · ${profile.name}` },
  description,
  applicationName: "ANIRUDH.OS",
  authors: [{ name: profile.name }],
  keywords: [profile.name, ...profile.descriptor, ...profile.keyTech],
  openGraph: { type: "website", title, description, siteName: "ANIRUDH.OS" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#0a0b0c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full">{children}</body>
    </html>
  );
}
