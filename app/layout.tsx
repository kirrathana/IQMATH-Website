import "./globals.css";
import Header from "./components/header";
import { ThemeProvider } from "./contexts/ThemeContext";

export const metadata = {
  title: "IQMATH TECHNOLOGIES",
  description: "Analytics & Engineering Training Company",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#0b0b0c] dark:bg-[#0b0b0c] light:bg-gray-50 dark:text-white light:text-gray-900 transition-colors duration-300">
        <ThemeProvider>
          <Header />
          {/* Padding top = navbar height */}
          <main className="pt-24">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
