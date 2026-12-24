import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import nextBase64 from "next-base64";

const Auth = nextBase64.encode(
  `${process.env.NEXT_PUBLIC_MIDTRANS_SERVER_KEY}` + ":",
);
const fetchTrans = async (id: string) => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_MIDTRANS_STATUS_URL}/${id}/status`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Basic ${Auth}`,
      },
    },
  );
  const requestData = await response.json();
  return requestData;
};

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  const session = await auth();
  let transaksi;
  let items;
  if (search) {
    const trans = await prisma.transaksi.findUnique({
      where: { id: search },
    });
    if (trans?.metodeBayar === "online") {
      const transFetch = await fetchTrans(search);
      if (transFetch.status_code === "200") {
        try {
          await prisma.transaksi.update({
            where: { id: trans.id },
            data: {
              statusBayar: "Lunas",
              pelunas: "midtrans",
            },
          });
          await prisma.imageDokTrans.updateMany({
            where: { idTransaksi: trans.id },
            data: {
              isActive: true,
              pelunas: "midtrans",
            },
          });
        } catch (error) {}
      }
      transaksi = await prisma.transaksi.findUnique({
        where: { id: search },
      });
    } else {
      transaksi = trans;
    }
    items = await prisma.imageDokTrans.findMany({
      where: { idTransaksi: search },
    });
  }

  return NextResponse.json({ session, transaksi, items });
}
