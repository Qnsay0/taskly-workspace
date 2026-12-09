import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Taskly — mniej chaosu, więcej zrobione",
  description: "Uporządkuj zadania i skup się na tym, co ważne.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className={cn("font-sans", geist.variable)}>
      <body>{children}</body>
    </html>
  );
}
