import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const page = parseInt(searchParams.get("page") || "1");
  const perPage = parseInt(searchParams.get("perPage") || "1");

  const start = (page - 1) * perPage;
  const transaksi = await prisma.ori.findMany({});
  const result = await prisma.ori.findMany({
    orderBy: { createdAt: "desc" },
    take: perPage,
    skip: start,
  });
  const transaksiPag = result;
  const totalTransaksi = parseInt(transaksi.length.toString() || "0");

  return NextResponse.json({
    transaksi,
    transaksiPag,
    totalTransaksi,
  });
}
