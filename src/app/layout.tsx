import "../styles/globals.css";

export const metadata = {
  title: "Fashion Hub",
  description: "Open-source fashion storefront — starter project"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
