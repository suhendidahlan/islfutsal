import NavbarAdmin1 from "@/components/pageComponent/navbar/navbar-admin1";
import type { Metadata } from "next";
import NavbarAdmin from "@/components/dashboard/menu/navbar";
import NavbarDashboard from "@/components/pageComponent/navbar/navDash";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "ISL Futsal Screening",
  description: "Inspire Student League",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();
  if (session?.user.role !== "screening") {
    redirect("/notFound");
  }
  return (
    <div className="">
      <div className="w-full">{children}</div>
    </div>
  );
}
