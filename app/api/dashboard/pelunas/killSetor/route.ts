import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { transaksi, User } from "@prisma/client";

interface newTrans {
  id: number;
  idTrans: string;
  idTicket: string;
  idPertandingan: string;
  nama: string;
  email: string;
  kategoriTiket: string;
  qty: number;
  price: number;
}

export async function POST(req: NextRequest) {
  const { idUser, listTrans, category } = await req.json();
  let res;
  if (idUser) {
    if (category === "ticket") {
      if (listTrans) {
        listTrans.map(async (item: newTrans) => {
          try {
            await prisma.transaksi.update({
              data: {
                pelunas: idUser,
              },
              where: { id: item.idTrans },
            });
            await prisma.ticket.updateMany({
              data: {
                pelunas: idUser,
              },
              where: {
                idTransaksi: item.idTrans,
              },
            });
          } catch (error) {
            res = "failed";
          }
        });
        res = "success";
      } else {
        res = "no trans";
      }
    } else if (category === "registrasi") {
      if (listTrans) {
        listTrans.map(async (item: transaksi) => {
          try {
            await prisma.transaksi.update({
              data: {
                pelunas: idUser,
              },
              where: { id: item.id },
            });
          } catch (error) {
            res = "failed";
          }
        });
        res = "success";
      } else {
        res = "no trans";
      }
    } else if (category === "dokumentasi") {
      if (listTrans) {
        listTrans.map(async (item: transaksi) => {
          try {
            await prisma.transaksi.update({
              data: {
                pelunas: idUser,
              },
              where: { id: item.id },
            });
            await prisma.imageDokTrans.updateMany({
              data: {
                pelunas: idUser,
              },
              where: {
                idTransaksi: item.id,
              },
            });
          } catch (error) {
            res = "failed";
          }
        });
        res = "success";
      } else {
        res = "no trans";
      }
    }
  } else {
    res = "no user";
  }
  return NextResponse.json({
    res,
  });
}
