import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import nextBase64 from "next-base64";
import { ticket, transaksi } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  const session: any = await auth();
  let transaksi: transaksi[];
  let tickets: ticket[];

  if (search) {
    const updateTrans = await prisma.transaksi.findMany({
      where: {
        email: search,
        jenisProduk: "ticket",
        statusBayar: { not: "pendahuluan" },
      },
      orderBy: { createdAt: "desc" },
    });
    transaksi = updateTrans;
    tickets = await prisma.ticket.findMany({
      where: { email: search },
    });
  } else {
    transaksi = [];
    tickets = [];
  }

  return NextResponse.json({ session, transaksi, tickets });
}
