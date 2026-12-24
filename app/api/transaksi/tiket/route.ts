import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import nextBase64 from "next-base64";
import { ticket, transaksi } from "@prisma/client";

export async function GET() {
  const session: any = await auth();
  let transaksi: transaksi[];
  let tickets: ticket[];

  if (session) {
    const updateTrans = await prisma.transaksi.findMany({
      where: {
        idUser: session.user.id,
        jenisProduk: "ticket",
        statusBayar: { not: "pendahuluan" },
      },
      orderBy: { createdAt: "desc" },
    });
    transaksi = updateTrans;
    tickets = await prisma.ticket.findMany({
      where: { idUser: session.user.id },
    });
  } else {
    transaksi = [];
    tickets = [];
  }

  return NextResponse.json({ session, transaksi, tickets });
}
