import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { QuizProvider } from "@/lib/quiz/QuizProvider";
import { colors } from "@/lib/theme/colors";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HOLYWATER Quiz",
  description: "Discover your reading preferences with our quiz",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} font-sans antialiased`}
        style={{ backgroundColor: colors.bg }}
      >
        <QuizProvider>
          <div className="min-h-dvh flex justify-center">
            <div className="w-full max-w-md min-h-dvh flex flex-col">
              {children}
            </div>
          </div>
        </QuizProvider>
      </body>
    </html>
  );
}
