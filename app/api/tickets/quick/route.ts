import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { getDataKetentuanUmum } from "@/components/dashboard/ticket/ketentuan/data";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("id");

  const session = await auth();
  let competition;
  let regional;
  let day;
  let ticketCat;
  let venue;
  if (id) {
    const reg = await prisma.kategoriRegional.findUnique({
      where: { id },
    });
    regional = reg;
    const comp = await prisma.kompetisi.findUnique({
      where: { id: reg?.idKompetisi },
    });
    competition = comp?.title + ` TICKET`;

    const kat = await prisma.kategoriTiket.findMany({
      where: { idRegional: id },
    });

    const ticketCatAll = kat.filter((dt) => dt.seatCat === "quick");
    ticketCat = ticketCatAll;
    const first = ticketCatAll[0];
    const hari = await prisma.hariKe.findUnique({
      where: { id: first.idHari },
    });
    day = hari;
    if (first) {
      const ven = await prisma.venueTiket.findUnique({
        where: { id: first?.idVenueTiket },
      });
      venue = ven?.gambar;
    } else {
      venue = "";
    }
  }
  const ketentuanTiket = await getDataKetentuanUmum();

  const nonUserIsActive = true;

  return NextResponse.json({
    session,
    competition,
    regional,
    day,
    ketentuanTiket,
    ticketCat,
    venue,
    nonUserIsActive,
  });
}
