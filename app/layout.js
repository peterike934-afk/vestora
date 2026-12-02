import "./globals.css";
import { UserProvider } from "@/contexts/UserContext";
import Script from "next/script";
import { SITE_URL, SITE_NAME } from "@/lib/site";

// Site-wide defaults. No canonical here: it would be inherited by every page.
// Public pages set their own canonical URL.
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Explore fixed-term plans, follow deposits and withdrawals, and keep every account action in one place.",
  applicationName: SITE_NAME,
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <Script id="dashboard-theme-init" strategy="beforeInteractive">
          {`try {
            const theme = window.localStorage.getItem("vestora-dashboard-theme");
            document.documentElement.dataset.dashboardTheme = theme === "dark" ? "dark" : "light";
          } catch {
            document.documentElement.dataset.dashboardTheme = "light";
          }`}
        </Script>
        <UserProvider>{children}</UserProvider>
      </body>
    </html>
  );
}