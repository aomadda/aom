import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GlobalSearch from "@/components/GlobalSearch";
import CustomScrollbar from "@/components/CustomScrollbar";
import QuizUserSync from "@/components/QuizUserSync";
import { getSession } from "@/lib/auth/session";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aomadda.com";
const description =
  "AOM Adda is an online preparation platform, designed for candidates studying for the Assistant Operations Manager (AOM) and related departmental or promotional examinations.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "AOM Adda",
  description,
  openGraph: {
    title: "AOM Adda",
    description,
    url: siteUrl,
    siteName: "AOM Adda",
    type: "website",
    images: [
      {
        url: "/logo.jpeg?v=3",
        width: 1254,
        height: 1254,
        alt: "AOM Adda logo",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AOM Adda",
    description,
    images: ["/logo.jpeg?v=3"],
  },
  icons: {
    icon: [{ url: "/favicon.jpeg?v=3", type: "image/jpeg", sizes: "1254x1254" }],
    shortcut: [{ url: "/favicon.jpeg?v=3", type: "image/jpeg" }],
    apple: [{ url: "/favicon.jpeg?v=3", type: "image/jpeg" }],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let user: {
    id: string
    fullName: string
    email: string
    role: 'user' | 'admin'
  } | null = null
  try {
    const session = await getSession()
    if (session) {
      user = {
        id: session.userId,
        fullName: session.fullName,
        email: session.email,
        role: session.role,
      }
    }
  } catch {
    user = null
  }

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        id="aom-page"
        className={`${poppins.variable} flex min-h-screen flex-col bg-white antialiased`}
        suppressHydrationWarning={true}
      >
        <QuizUserSync userId={user?.id ?? null} />
        <Navbar user={user} />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
        <GlobalSearch />
        <CustomScrollbar />
      </body>
    </html>
  );
}
