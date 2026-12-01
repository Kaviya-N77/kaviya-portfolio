import "./globals.css";

export const metadata = {
  title: "Kaviya | Portfolio",
  description: "Personal portfolio website of Kaviya",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
