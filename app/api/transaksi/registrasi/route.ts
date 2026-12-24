import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import nextBase64 from "next-base64";
import { transaksi } from "@prisma/client";

export async function GET() {
  const session: any = await auth();
  let transaksi: transaksi[];

  if (session) {
    transaksi = await prisma.transaksi.findMany({
      where: {
        idUser: session.user.id,
        jenisProduk: "registrasi",
      },
    });
  } else {
    transaksi = [];
  }

  return NextResponse.json({ session, transaksi });
}
