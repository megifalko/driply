import "@mantine/core/styles.css";
import "@mantine/dates/styles.css";
import "./globals.css";

import type { Metadata } from "next";
import { MantineProvider } from "@mantine/core";
import { theme } from "@/theme/theme";

export const metadata: Metadata = {
  title: "Driply",
  description: "AI coffee recipe assistant for Fellow Aiden",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body>
        <MantineProvider theme={theme}>{children}</MantineProvider>
      </body>
    </html>
  );
}