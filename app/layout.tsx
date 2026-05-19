import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Prompt Cost Leak Scanner – Find Hidden Costs in Your AI Prompts",
  description: "Scan AI prompts to identify token waste, redundant instructions, and cost optimization opportunities. Save money on AI API costs."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f9957fec-0c8a-4bdf-af04-307355a7af31"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
