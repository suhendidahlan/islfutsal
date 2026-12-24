import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  const session = await auth();
  let transaksi;
  if (search) {
    const trans = await prisma.transaksi.findUnique({
      where: { id: search },
    });
    transaksi = trans;
  }

  return NextResponse.json({ session, transaksi });
}
