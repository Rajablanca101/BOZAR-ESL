import type { Metadata } from "next";
import "./globals.css";
import AuthRedirect from "./components/AuthRedirect";

export const metadata: Metadata = {
  title: "ESL — English Vocabulary",
  description: "A curated English as a Second Language vocabulary reference",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <AuthRedirect />
        {children}
      </body>
    </html>
  );
}
