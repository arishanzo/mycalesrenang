import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Daftar Pelatih — MYCA Center of Aquatic",
  description: "Pendaftaran resmi calon instruktur dan pelatih renang MYCA Center of Aquatic Semarang.",
};

export default function PelatihDaftarLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
