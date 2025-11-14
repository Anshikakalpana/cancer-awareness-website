import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '600'],  
  display: 'swap',
});
export const metadata: Metadata = {
  title: "Cancer Awareness & Support",
  description: "Cancer Awareness & Support is a platform dedicated to providing information, resources, and support for individuals affected by cancer. Our mission is to raise awareness about cancer prevention, early detection, and treatment options while fostering a supportive community for patients, survivors, and their families.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
