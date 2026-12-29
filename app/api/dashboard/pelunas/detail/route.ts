import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { imageDokTrans, pertandingan, team, ticket } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  const idUser = searchParams.get("idUser");
  const session = await auth();
  let user;
  const pertandingan: ticket[] = [];
  const teams: team[] = [];
  const imgDokTrans: imageDokTrans[] = [];
  let transaksi;
  let transaksiRefund;
  const allTicket: ticket[] = [];

  if (search) {
    if (idUser) {
      user = await prisma.user.findUnique({
        where: { id: idUser },
      });
      if (search === "ticket") {
        const tickets = await prisma.ticket.findMany({
          where: { pelunas: idUser },
        });
        allTicket.push(...tickets);
        const prt = tickets.filter((obj, i, arr) => {
          return (
            arr.findIndex(
              (dt) =>
                dt.idPertandingan === obj.idPertandingan &&
                dt.statusBayar === "Lunas",
            ) === i
          );
        });
        pertandingan.push(...prt);
      } else if (search === "registrasi") {
        const tim = await prisma.team.findMany();
        teams.push(...tim);
      } else if (search === "dokumentasi") {
        const img = await prisma.imageDokTrans.findMany();
        imgDokTrans.push(...img);
      }
      const allTrans = await prisma.transaksi.findMany({
        where: { jenisProduk: search, pelunas: idUser },
      });
      transaksi = allTrans.filter((tr) => tr.statusBayar === "Lunas");
      transaksiRefund = allTrans.filter((rf) => rf.statusBayar === "Refund");
    }
  }

  return NextResponse.json({
    session,
    user,
    pertandingan,
    teams,
    imgDokTrans,
    transaksi,
    transaksiRefund,
    allTicket,
  });
}
