import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Smart Money Hub — Personal Finance Made Simple",
    template: "%s | Smart Money Hub",
  },
  description:
    "Practical personal finance advice for real people. Learn budgeting, saving, investing, and how to make your money work harder.",
  keywords: [
    "personal finance",
    "budgeting",
    "saving money",
    "investing for beginners",
    "side hustles",
    "debt payoff",
    "frugal living",
    "money management",
  ],
  authors: [{ name: "Alex" }],
  creator: "Smart Money Hub",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://smartmoneyhub.com",
    siteName: "Smart Money Hub",
    title: "Smart Money Hub — Personal Finance Made Simple",
    description:
      "Practical personal finance advice for real people. Learn budgeting, saving, investing, and how to make your money work harder.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Smart Money Hub — Personal Finance Made Simple",
    description:
      "Practical personal finance advice for real people. Learn budgeting, saving, investing, and how to make your money work harder.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "YOUR_GOOGLE_VERIFICATION_CODE",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

function Header() {
  return (
    <header className="border-b border-gray-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
      <div className="container-main">
        <div className="flex items-center justify-between h-16">
          <a
            href="/"
            className="text-xl font-extrabold text-gray-900 tracking-tight hover:text-primary-600 transition-colors"
          >
            <span className="text-primary-600">Smart</span>Money
          </a>

          <nav className="hidden md:flex items-center gap-8">
            <a
              href="/blog"
              className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors"
            >
              All Articles
            </a>
            <a
              href="/category/budgeting"
              className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors"
            >
              Budgeting
            </a>
            <a
              href="/category/saving-money"
              className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors"
            >
              Saving
            </a>
            <a
              href="/category/investing"
              className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors"
            >
              Investing
            </a>
            <a
              href="/about"
              className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors"
            >
              About
            </a>
          </nav>

          <div className="md:hidden">
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}

function MobileMenu() {
  return (
    <details className="relative">
      <summary className="list-none cursor-pointer p-2 text-gray-600 hover:text-primary-600">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </summary>
      <nav className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-2">
        <a
          href="/blog"
          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
        >
          All Articles
        </a>
        <a
          href="/category/budgeting"
          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
        >
          Budgeting
        </a>
        <a
          href="/category/saving-money"
          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
        >
          Saving
        </a>
        <a
          href="/category/investing"
          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
        >
          Investing
        </a>
        <a
          href="/about"
          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
        >
          About
        </a>
      </nav>
    </details>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-20">
      <div className="container-main py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-lg font-bold mb-4">
              <span className="text-primary-400">Smart</span>Money
            </h3>
            <p className="text-sm leading-relaxed">
              Practical personal finance advice for real people. No jargon, no
              gimmicks — just actionable money tips that work.
            </p>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">
              Categories
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/category/budgeting"
                  className="hover:text-white transition-colors"
                >
                  Budgeting
                </a>
              </li>
              <li>
                <a
                  href="/category/saving-money"
                  className="hover:text-white transition-colors"
                >
                  Saving Money
                </a>
              </li>
              <li>
                <a
                  href="/category/investing"
                  className="hover:text-white transition-colors"
                >
                  Investing
                </a>
              </li>
              <li>
                <a
                  href="/category/making-money"
                  className="hover:text-white transition-colors"
                >
                  Making Money
                </a>
              </li>
              <li>
                <a
                  href="/category/credit-debt"
                  className="hover:text-white transition-colors"
                >
                  Credit & Debt
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">
              Site
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/privacy"
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  className="hover:text-white transition-colors"
                >
                  All Articles
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>
            &copy; {new Date().getFullYear()} Smart Money Hub. All rights
            reserved.
          </p>
          <p className="mt-1 text-gray-500">
            Disclaimer: This site provides educational content only. It is not
            financial advice. Always do your own research.
          </p>
        </div>
      </div>
    </footer>
  );
}
