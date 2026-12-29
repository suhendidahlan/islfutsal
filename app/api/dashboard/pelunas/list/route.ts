import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { transaksi, User } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  const cat = searchParams.get("cat");

  //
  const transaksi: transaksi[] = [];
  const transaksiRefund: transaksi[] = [];
  const pelunas: User[] = [];
  if (search) {
    if (cat) {
      const allPelunas = await prisma.user.findMany({
        where: { role: cat },
      });
      const allTrans = await prisma.transaksi.findMany({
        where: { jenisProduk: search, metodeBayar: "cash" },
      });

      if (allTrans) {
        const trLun = allTrans.filter((tr) => tr.statusBayar === "Lunas");
        const trRef = allTrans.filter((rf) => rf.statusBayar === "Refund");

        if (allPelunas) {
          allPelunas.map((itm) => {
            const trn = trLun.filter((dt) => dt.pelunas === itm.id);
            transaksi.push(...trn);
            const trnRef = trRef.filter((dt) => dt.pelunas === itm.id);
            transaksiRefund.push(...trnRef);
          });
          pelunas.push(...allPelunas);
        }
      }
    }
  }

  return NextResponse.json({
    transaksi,
    transaksiRefund,
    pelunas,
  });
}
