import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BP Reminder — Smart Blood Pressure Medication Timing",
  description: "Track blood pressure readings and optimize medication timing for better hypertension control."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9750c701-76a6-43d7-b747-20c905de172f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
