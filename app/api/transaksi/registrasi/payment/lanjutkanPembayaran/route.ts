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
  const session: any = await auth();

  let transaksi;

  if (search) {
    const trans = await prisma.transaksi.findUnique({
      where: { id: search },
    });
    if (trans?.metodeBayar === "online") {
      const transFetch = await fetchTrans(search);
      if (transFetch.status_code === "200") {
        await prisma.transaksi.update({
          where: { id: search },
          data: {
            statusBayar: "Lunas",
            pelunas: "midtrans",
          },
        });

        const team = await prisma.team.findUnique({
          where: { id: trans?.idProduk },
        });

        const bayar = team?.bayarJumlah || 0;
        const pay = trans?.total || 0;

        if (team) {
          await prisma.team.update({
            data: {
              bayarJumlah: team ? pay * 0.5 + bayar : bayar,
            },
            where: { id: trans?.idProduk },
          });
        }
      } else {
        await prisma.transaksi.update({
          where: { id: search },
          data: { statusBayar: "Gagal" },
        });
      }
      transaksi = await prisma.transaksi.findUnique({
        where: { id: search },
      });
    } else {
      transaksi = trans;
    }
  }

  return NextResponse.json({ session, transaksi });
}
