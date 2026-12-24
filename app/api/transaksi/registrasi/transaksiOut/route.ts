import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { kategoriTiket, ticket } from "@prisma/client";
import { redirect } from "next/navigation";

export const GET = async (req: NextRequest) => {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("search") || "";
  await prisma.transaksi.update({
    where: { id },
    data: {
      statusBayar: "Out of Order",
    },
  });

  return NextResponse.json({});
};
