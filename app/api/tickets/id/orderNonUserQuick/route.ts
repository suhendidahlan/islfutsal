import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function POST(req: NextRequest) {
  const { email, password, idKategori, qty } = await req.json();

  const jumlah = parseInt(qty);

  const idTransaksi = Math.random().toString(32).slice(6);

  let res;
  let idTransAwal;

  const tiketKategori = await prisma.kategoriTiket.findUnique({
    where: { id: idKategori },
  });

  const prt = await prisma.pertandingan.findMany({
    where: { idHari: tiketKategori?.idHari },
  });
  const pertandingan = prt[0];

  if (tiketKategori) {
    if (tiketKategori.seatCat === "seat") {
      const seat = await prisma.nomorSeat.findMany({
        where: { idKategoriTiket: tiketKategori.id, isActive: true },
      });
      if (seat.length > 0) {
        if (seat.length < jumlah) {
          res = "Jumlah order melebihi tiket yang tersedia.";
        }
        const saveTrans = await prisma.transaksi.findMany({
          where: {
            email,
            statusBayar: "Menunggu Pembayaran",
            jenisProduk: "ticket",
          },
        });
        if (saveTrans.length > 0) {
          saveTrans.map(async (item) => {
            const tiket = await prisma.ticket.findMany({
              where: { idTransaksi: item.id },
            });
            if (tiket) {
              tiket.map(async (data) => {
                try {
                  await prisma.nomorSeat.update({
                    data: { isActive: true },
                    where: { id: data.idSeat },
                  });
                } catch (error) {
                  res = "failed";
                }
              });
            }
          });
          try {
            await prisma.transaksi.deleteMany({
              where: {
                email,
                jenisProduk: "ticket",
                statusBayar: "Menunggu Pembayaran",
              },
            });
            await prisma.ticket.deleteMany({
              where: { email, statusBayar: "Menunggu Pembayaran" },
            });
          } catch (error) {
            res = "failed";
          }
        }
        const totalHargaAwal = tiketKategori.harga * jumlah;
        if (pertandingan) {
          try {
            const transaksiAwal = await prisma.transaksi.create({
              data: {
                idTransaksi,
                idUser: password,
                jenisProduk: "ticket",
                metodeBayar: "cash",
                nama: email,
                email,
                noTelp: "",
                idProduk: tiketKategori.idHari,
                namaProduk: "Ticket Quick On The Spot",
                harga: tiketKategori.harga,
                size: "uncategorized",
                qty: jumlah,
                berat: 0,
                ongkir: 0,
                pajak: 0,
                disc: 0,
                total: totalHargaAwal,
                statusBayar: "Menunggu Pembayaran",
                pelunas: "belum",
              },
            });
            const tickets = Array.from({ length: jumlah }).map((item, no) => ({
              idKompetisi: pertandingan.idKompetisi,
              idRegional: pertandingan.idRegional,
              idNomorTanding: pertandingan.idNomorTanding,
              idHari: pertandingan.idHari,
              idBabak: pertandingan.idBabak,
              idPertandingan: "quick",
              idKategoriTiket: idKategori,
              idSeat: "belum",
              kompetisi: pertandingan.kompetisi,
              regional: pertandingan.regional,
              nomorTanding: pertandingan.nomorTanding,
              hariKe: pertandingan.hariKe,
              babak: pertandingan.babak,
              kategoriTiket: tiketKategori.title,
              timA: pertandingan.timA,
              timB: pertandingan.timB,
              logoA: pertandingan.logoA,
              logoB: pertandingan.logoB,
              tanggal: pertandingan.tanggal,
              waktu: pertandingan.pukul,
              venue: pertandingan.venue,
              idTransaksi: transaksiAwal.id,
              idUser: password,
              nama: email,
              email,
              noTelp: "",
              harga: tiketKategori.harga,
              pajak: 0,
              disc: 0,
              total: tiketKategori.harga,
              noSeat: "-",
              jenisBayar: "belum",
              statusBayar: "Menunggu Pembayaran",
              pelunas: "belum",
              cat: "quick",
            }));
            await prisma.ticket.createMany({
              data: tickets,
            });
            res = "success";
            idTransAwal = transaksiAwal.id;
          } catch (error) {
            res = "failed";
          }
          //
        } else {
          res = "Tidak Ada Pertandingan";
        }
      } else {
        res = "Belum Ada Nomor Seat Tersedia.";
      }
    } else {
      const seatNon = await prisma.nomorSeat.findFirst({
        where: { idKategoriTiket: tiketKategori.id },
      });
      if (seatNon) {
        const jmlSeatNon = seatNon.jmlNonSeatJual - seatNon.jmlNonSeatBeli;
        if (jmlSeatNon < jumlah) {
          res = "Jumlah order melebihi tiket yang tersedia.";
        }
        const saveTrans = await prisma.transaksi.findMany({
          where: {
            email,
            statusBayar: "Menunggu Pembayaran",
            jenisProduk: "ticket",
          },
        });
        if (saveTrans.length > 0) {
          saveTrans.map(async (item) => {
            const tiket = await prisma.ticket.findMany({
              where: { idTransaksi: item.id },
            });
            if (tiket) {
              tiket.map(async (data) => {
                const seat = await prisma.nomorSeat.findUnique({
                  where: { id: data.idSeat },
                });
                const seatJml = seat?.jmlNonSeatBeli;
                if (seat) {
                  try {
                    await prisma.nomorSeat.update({
                      where: { id: data.idSeat },
                      data: {
                        jmlNonSeatBeli: seat.jmlNonSeatBeli - tiket.length,
                      },
                    });
                  } catch (error) {
                    res = "failed";
                  }
                }
              });
            }
          });
          try {
            await prisma.transaksi.deleteMany({
              where: {
                email,
                jenisProduk: "ticket",
                statusBayar: "Menunggu Pembayaran",
              },
            });
            await prisma.ticket.deleteMany({
              where: { email, statusBayar: "Menunggu Pembayaran" },
            });
          } catch (error) {
            res = "failed";
          }
        }
        if (pertandingan) {
          try {
            const totalHargaAwal = tiketKategori.harga * jumlah;
            const transaksiAwal = await prisma.transaksi.create({
              data: {
                idTransaksi,
                idUser: password,
                jenisProduk: "ticket",
                metodeBayar: "cash",
                nama: email,
                email,
                noTelp: "",
                idProduk: tiketKategori.idHari,
                namaProduk: "Ticket Quick On The Spot",
                harga: tiketKategori.harga,
                size: "uncategorized",
                qty: jumlah,
                berat: 0,
                ongkir: 0,
                pajak: 0,
                disc: 0,
                total: totalHargaAwal,
                statusBayar: "Menunggu Pembayaran",
                pelunas: "belum",
              },
            });
            const tickets = Array.from({ length: jumlah }).map((item, no) => ({
              idKompetisi: pertandingan.idKompetisi,
              idRegional: pertandingan.idRegional,
              idNomorTanding: pertandingan.idNomorTanding,
              idHari: pertandingan.idHari,
              idBabak: pertandingan.idBabak,
              idPertandingan: "quick",
              idKategoriTiket: idKategori,
              idSeat: seatNon.id,
              kompetisi: pertandingan.kompetisi,
              regional: pertandingan.regional,
              nomorTanding: pertandingan.nomorTanding,
              hariKe: pertandingan.hariKe,
              babak: pertandingan.babak,
              kategoriTiket: tiketKategori.title,
              timA: pertandingan.timA,
              timB: pertandingan.timB,
              logoA: pertandingan.logoA,
              logoB: pertandingan.logoB,
              tanggal: pertandingan.tanggal,
              waktu: pertandingan.pukul,
              venue: pertandingan.venue,
              idTransaksi: transaksiAwal.id,
              idUser: password,
              nama: email,
              email,
              noTelp: "",
              harga: tiketKategori.harga,
              pajak: 0,
              disc: 0,
              total: tiketKategori.harga,
              noSeat: "-",
              jenisBayar: "belum",
              statusBayar: "Menunggu Pembayaran",
              pelunas: "belum",
              cat: "quick",
            }));
            await prisma.ticket.createMany({
              data: tickets,
            });
            const nonSeat = await prisma.nomorSeat.findMany({
              where: { idKategoriTiket: tiketKategori.id },
            });
            nonSeat.map(async (item) => {
              const jmlBeli = await prisma.nomorSeat.findUnique({
                where: { id: item.id },
              });
              const qtBeli = jmlBeli ? jmlBeli.jmlNonSeatBeli : 0;
              await prisma.nomorSeat.update({
                where: { id: item.id },
                data: { jmlNonSeatBeli: qtBeli + jumlah },
              });
            });
            res = "success";
            idTransAwal = transaksiAwal.id;
          } catch (error) {
            res = "failed";
          }
          //
        } else {
          res = "Tidak Ada Pertandingan";
        }
      } else {
        res = "Belum Ada Nomor Seat Tersedia.";
      }
    }
  } else {
    res = "Belum Ada Kategori Ticket Tersedia.";
  }

  return NextResponse.json({
    res,
    idTransAwal,
  });
}
