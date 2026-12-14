import "./globals.css";
import type { Metadata } from "next";
import { AgentBridge } from "@/components/AgentBridge";

export const metadata: Metadata = {
  title: "Scribbly — A shared canvas for teams",
  description: "Sketch ideas and map them together in a shared room.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-paper text-ink font-sans">
        <AgentBridge />
        {children}
      </body>
    </html>
  );
}
