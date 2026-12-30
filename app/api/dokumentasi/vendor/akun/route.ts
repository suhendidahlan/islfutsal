import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { imageDokTrans, pertandingan } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idVendor = searchParams.get("idVendor");
  const session = await auth();
  let akses;
  let logo;
  //
  const pertandingan: pertandingan[] = [];
  const allItems: imageDokTrans[] = [];
  let vendor;

  if (idVendor) {
    vendor = await prisma.vendorDok.findUnique({
      where: { id: idVendor },
    });
    const items = await prisma.imageDokTrans.findMany({
      where: { idVendor, isActive: true },
    });
    const itm = items[0];
    allItems.push(...items);
    const prtItems = items.filter((obj, i, arr) => {
      return (
        arr.findIndex((dt) => dt.idPertandingan === obj.idPertandingan) === i
      );
    });
    if (prtItems.length > 0) {
      const matches = await prisma.pertandingan.findMany({
        where: { idRegional: itm.idRegional },
      });
      const prt: pertandingan[] = [];
      prtItems.map((dt) => {
        const myPrt = matches.filter((mt) => mt.id === dt.idPertandingan)[0];
        prt.push(myPrt);
      });
      pertandingan.push(...prt);
    }

    if (session) {
      const pmn = await prisma.pemainDok.findMany({
        where: { idVendor },
      });
      if (pmn.length > 0) {
        const myPmn = pmn.filter((dt) => dt.idUser === session.user.id);
        if (myPmn.length > 0 || session.user.role === "admin") {
          akses = true;
        } else {
          akses = false;
        }
      } else {
        akses = false;
      }
    } else {
      akses = false;
    }
  }
  const transaksi = await prisma.transaksi.findMany({
    where: {
      jenisProduk: "dokumentasi",
      statusBayar: "Lunas",
    },
  });

  return NextResponse.json({
    pertandingan,
    allItems,
    transaksi,
    session,
    vendor,
    akses,
  });
}
