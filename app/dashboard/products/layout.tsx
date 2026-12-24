import NavbarAdmin1 from "@/components/pageComponent/navbar/navbar-admin1";
import type { Metadata } from "next";
import NavbarAdmin from "@/components/dashboard/menu/navbar";
import NavbarDashboard from "@/components/pageComponent/navbar/navDash";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "SUHE Apparel | Dashboard Admin",
  description: "SUHE Activewear Apparel Admin Page",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();
  if (session?.user.role !== "admin") {
    return redirect("/notFound");
  }
  return (
    <div>
      <div className="h-20 laptop:h-10"></div>
      <div className="laptop:w-full">
        <div className="laptop:w-[100%]">{children}</div>
      </div>
    </div>
  );
}
