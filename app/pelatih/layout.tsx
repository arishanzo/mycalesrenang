import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portal Pelatih — MYCA Center of Aquatic",
  description: "Panel admin instruktur MYCA untuk absensi les private, pendapatan gaji, biodata, dan pengaturan akun.",
};

export default function PelatihLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
