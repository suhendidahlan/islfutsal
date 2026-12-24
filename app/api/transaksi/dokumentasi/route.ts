import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import nextBase64 from "next-base64";
import { imageDokTrans, ticket, transaksi } from "@prisma/client";

export async function GET() {
  const session: any = await auth();
  let transaksi: transaksi[];
  let items: imageDokTrans[];

  if (session) {
    const updateTrans = await prisma.transaksi.findMany({
      where: {
        idUser: session.user.id,
        jenisProduk: "dokumentasi",
        statusBayar: { not: "pendahuluan" },
      },
      orderBy: { createdAt: "desc" },
    });
    transaksi = updateTrans;
    items = await prisma.imageDokTrans.findMany({
      where: { idUser: session.user.id },
    });
  } else {
    transaksi = [];
    items = [];
  }

  return NextResponse.json({ session, transaksi, items });
}
