
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quotation Comparison | Great Value Realty",
  description: "Supplier quotation comparison and procurement management portal"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
