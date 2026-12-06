import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login Pelatih — MYCA Center of Aquatic",
  description: "Portal masuk resmi untuk instruktur dan pelatih renang MYCA Center of Aquatic Semarang.",
};

export default function PelatihLoginLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
