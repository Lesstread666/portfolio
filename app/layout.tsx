import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import Navigation from "@/components/layout/Navigation";
import "./globals.css";
import BackgroundSceneLoader from "@/components/three/scenes/BackgroundSceneLoader";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron" });

export const metadata: Metadata = {
  title: "Vladislav Maksimov - Frontend Developer",
  description: "Portfolio of Vladislav Maksimov",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${orbitron.variable}`}>
      <body>
        <BackgroundSceneLoader/>
        <Navigation />
        {children}
      </body>
    </html>
  );
}
