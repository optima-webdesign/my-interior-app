import "./globals.css";
import { Playfair_Display, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer"; 
import SmoothScroll from "@/components/SmoothScroll"; // 👈 Import Zaroori Hai
import ScrollProgress from "@/components/ScrollProgress"; 
import FloatingWhatsapp from "@/components/FloatingWhatsapp";

// Optimize fonts
const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  variable: "--font-playfair",
  display: "swap",
});

export const metadata = {
  title: "Aura Spaces | Bespoke Interior Design & Furniture",
  description: "Transforming spaces into assets. Premium interior design and turnkey execution services in Gujarat.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body 
        className={`
          ${inter.variable} ${playfair.variable} 
          font-sans antialiased 
          bg-bg-main text-text-main
          selection:bg-primary selection:text-white
        `}
      >
        {/* FIXED ELEMENTS (Scroll ke bahar rahenge) */}
        <Navbar />
        <ScrollProgress />
        <FloatingWhatsapp /> 

        {/* 🟢 SCROLL WRAPPER (Yahan galti thi, ab yeh sahi hai) */}
        <SmoothScroll>
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}