"use client";
import React, { useEffect, useState } from "react";
import Script from "next/script";
import Link from "next/link";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { tanggal } from "@/components/pageComponent/intl/intl";
import Navbar from "@/components/pageComponent/navbar/page";
import MenungguPembayaranTiket from "@/components/transaksi/tickets/menungguPembayaran";
import { ticket, transaksi } from "@prisma/client";
import Image from "next/image";
import { HiArrowLongRight } from "react-icons/hi2";
import { useSearchParams } from "next/navigation";
import { DeleteButtonTransaksi } from "@/components/ticket/transaksi/button";
import QRCodeImage from "@/components/pageComponent/qrcode/qrCodeImage";
import { IoMdClose } from "react-icons/io";

const RiwayatTrans = () => {
  const params = useSearchParams();
  const search = params.get("search");
  const [session, setSession] = useState<any>();
  const [list, setList] = useState<transaksi>();
  const [tiket, setTiket] = useState<ticket>();
  const [jmlTiket, setJmlTiket] = useState(0);
  const user = session?.user;
  const role = user ? user.role : "user";
  const [show, setShow] = useState("");

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setList(data.transaksi);
          setTiket(data.tickets);
          setJmlTiket(data.jmlTiket);
          setShow("");
        });
    };
    fetching(`/api/transaksi/tiket/payment?search=${search}`);
  }, []);

  //
  const [partyTime, setPartyTime] = useState(false);
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  const timeOut = async (url: string) => {
    await fetch(url);
  };

  useEffect(() => {
    if (list) {
      const create = new Date(list.updatedAt);
      const target = create.setHours(create.getHours() + 1);

      const interval = setInterval(() => {
        const now = new Date();
        const difference = target - now.getTime();

        const d = Math.floor(difference / (1000 * 60 * 60 * 24));
        setDays(d);

        const h = Math.floor(
          (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        );
        setHours(h);

        const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        setMinutes(m);

        const s = Math.floor((difference % (1000 * 60)) / 1000);
        setSeconds(s);

        if (d <= 0 && h <= 0 && m <= 0 && s <= 0) {
          setPartyTime(true);
        }
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [list]);

  useEffect(() => {
    if (partyTime == true) {
      if (list) {
        if (list.statusBayar === "Menunggu Pembayaran") {
          timeOut(`/api/tickets/transaksiOut?search=${list.id}`);
        }
      }
    }
  }, [partyTime]);

  const [klik, setKlik] = useState(false);
  useEffect(() => {
    if (list?.statusBayar === "Menunggu Pembayaran") {
      setKlik(true);
    } else {
      setKlik(false);
    }
  }, [list]);

  return (
    <div className="h-full mb-8">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="tablet:mx-10 laptop:mx-14 laptop:w-1/2">
        <div className="my-10">
          <div className="text-lg font-bold my-3 mx-6 my-2">Pembayaran</div>
          {list ? (
            <div className="">
              <div className="bg-stone-100 m-1">
                <div className="p-2">
                  <div className="text-center">
                    <div className="font-bold">QUICK TICKET ON THE SPOT</div>
                    <div className="">{tiket?.hariKe}</div>
                  </div>
                  <div className="flex justify-between items-center text-sm border-slate-400 border-y-[1px] my-1">
                    <div className="">QTY : {jmlTiket} Ticket</div>
                    <div className="m-1 font-bold text-slate-600">
                      {rupiah.format(list?.total || 0)}
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center mx-2">
                  <div className="flex items-center">
                    <p className="text-xs text-slate-600">ID Transaksi :</p>
                    <p className="text-sm font-bold mx-2">
                      {list?.idTransaksi}
                    </p>
                  </div>
                  <div className="text-xs text-center">
                    <p className="text-slate-600">Status :</p>
                    <div className="font-bold px-3">
                      {list?.statusBayar === "Menunggu Pembayaran" && (
                        <div className="bg-yellow-300 px-3">
                          {list?.statusBayar}
                        </div>
                      )}
                      {list?.statusBayar === "Lunas" && (
                        <div className="bg-green-400 px-3">
                          {list.statusBayar}
                        </div>
                      )}
                      {list?.statusBayar === "Refund" && (
                        <div className="bg-red-600 px-3 text-white">
                          {list.statusBayar}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex justify-between">
                  <div className="">
                    <div className="px-2">
                      <div className="text-xs text-slate-600 italic">
                        Metode : {list?.metodeBayar}
                      </div>
                      {/* <div className="text-xs text-slate-600 italic">
                        Tanggal :{" "}
                        {tanggal.format(new Date(list?.createdAt || ""))}
                      </div> */}
                    </div>
                  </div>
                  <Link
                    href={`/transaksi/tickets/${list?.id}`}
                    className="flex items-center text-[11px] italic self-start p-4 active:bg-blue-200"
                  >
                    Lihat Detail
                    <HiArrowLongRight size={20} className="mx-1 opacity-50" />
                  </Link>
                </div>
              </div>
              {list?.statusBayar === "Lunas" && (
                <div className="">
                  <div className="text-center bg-stone-100 p-2 rounded-xl mx-[10%]">
                    <p className="font-bold text-green-500 text-md">
                      Transaksi Anda Berhasil.
                    </p>
                    <p className="text-sm italic my-2">
                      Silahkan cek detail transaksi anda.
                    </p>
                  </div>
                  <div
                    onClick={() => setShow(list.id)}
                    className={`text-center p-1 rounded-md mx-[20%] ${show === list.id ? `bg-slate-100` : `bg-blue-600 text-white`}`}
                  >
                    <Link href={`/ticket/ticketing/${list.id}`}>
                      {show === list.id ? `Loading...` : `Show Ticket`}
                    </Link>
                  </div>
                </div>
              )}
              {list?.statusBayar === "Menunggu Pembayaran" && (
                <div className="my-2">
                  <div className="my-8">
                    {list.statusBayar === "Menunggu Pembayaran" ? (
                      <div className="">
                        {partyTime ? (
                          <></>
                        ) : (
                          <div className="flex justify-center text-sm">
                            <div className="mr-2 italic">
                              Payment expired at.
                            </div>
                            <div className={days <= 0 ? `hidden` : `flex mx-1`}>
                              <p>{days}</p>
                              <p>Hari</p>
                            </div>
                            <div className="flex font-bold">
                              <p>{hours}</p>
                              <p className="mx-1">:</p>
                              <p>{minutes}</p>
                              <p className="mx-1">:</p>
                              <p>{seconds}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <></>
                    )}
                    <div className="">
                      {partyTime ? (
                        <div className="my-2">
                          <p className="text-center text-red-600 font-bold">
                            Time is out. Payment Expired.
                          </p>
                          <div className="text-center underline italic text-blue-400 mt-4">
                            <Link href="/">Back to Home</Link>
                          </div>
                        </div>
                      ) : (
                        <div className="my-2">
                          <div className="flex py-2 px-2 justify-around items-center mt-4 cursor-pointer">
                            <DeleteButtonTransaksi id={list.id} />
                            <div
                              onClick={() => setKlik(!klik)}
                              className="flex w-[80%] justify-between border border-slate-300 rounded-md px-3 py-1"
                            >
                              <div className="tracking-wider font-bold active:bg-blue-200">
                                Bayar
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
              {list?.statusBayar === "Out of Order" && (
                <div className="text-red-500 text-center italic">
                  Your Payment expired
                </div>
              )}
              {list?.statusBayar === "Gagal" && (
                <div className="text-red-500 text-center italic">
                  Transaksi Anda Gagal
                </div>
              )}
            </div>
          ) : (
            <div className="text-center">
              <p className="italic">Sedang Memuat Data...</p>
            </div>
          )}
        </div>
      </div>
      <div
        className={`${
          klik ? `top-0 ease-out opacity-100` : `-top-[150%] ease-out opacity-0`
        } w-full bg-stone-500/80 fixed laptop:w-[80%] h-screen z-50 duration-300 delay-300`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[80%]">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setKlik(!klik);
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer active:bg-blue-200"
            >
              <IoMdClose size={20} />
            </button>
          </div>
          <div className="mt-4">
            <p className="font-bold text-xl text-center bg-stone-100 rounded-md p-2">
              PAYMENT ID
            </p>
            <div className="flex justify-center">
              <QRCodeImage data={list?.idTransaksi || " "} width={200} />
            </div>
            <div className="flex justify-center items-center text-xs">
              <p>ID : </p>
              <p className="ml-2 font-bold">{list?.idTransaksi}</p>
            </div>
            <div className="mt-2 text-center">
              <p className="text-xs">Total Transaksi : </p>
              <p className="font-bold text-xl">
                {rupiah.format(list?.total || 0)}
              </p>
            </div>
            <div className="text-center my-4 bg-stone-100 mx-2 p-2">
              <p>
                Tunjukkan QR-Code kepada panitia penyelenggara dan silahkan
                lakukan pembayaran secara CASH.
              </p>
            </div>
            <div className="text-center text-xs italic text-slate-500">
              <p>
                Jika sudah melakukan pembayaran, silahkan klik konfirmasi di
                bawah ini.
              </p>
            </div>
            <div className="bg-slate-800 p-2 rounded-xl text-white text-center my-3">
              <a href="">Konfirmasi</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiwayatTrans;
