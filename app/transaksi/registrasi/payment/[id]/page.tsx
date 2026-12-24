"use client";
import React, { useEffect, useState } from "react";
import { auth } from "@/auth";
import Script from "next/script";
import Link from "next/link";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { tanggal } from "@/components/pageComponent/intl/intl";
import Navbar from "@/components/pageComponent/navbar/page";
import MenungguPembayaranRegis from "@/components/transaksi/team/menungguPembayaran";
import { transaksi } from "@prisma/client";
import { HiArrowLongRight } from "react-icons/hi2";

const RiwayatTrans = ({ params }: { params: { id: string } }) => {
  const [session, setSession] = useState<any>();
  const [list, setList] = useState<transaksi>();
  const user = session?.user;
  const role = user ? user.role : "user";
  const [show, setShow] = useState("");
  const myTelp = process.env.WA_NUMBER;

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setList(data.transaksi);
          setShow("");
        });
    };
    fetching(`/api/transaksi/registrasi/payment?search=${params.id}`);
  }, []);

  return (
    <div className="h-full mb-8">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <Script
        src={process.env.NEXT_PUBLIC_MIDTRANS_SNAP_URL}
        data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY}
      />
      <div className="tablet:mx-10 laptop:mx-14 laptop:w-1/2">
        <div className="my-10">
          <div className="text-lg font-bold my-3 mx-6 my-2">Pembayaran</div>
          {list ? (
            <div className="">
              <div className="bg-stone-100 m-1">
                <div className="p-2 text-sm">{list.namaProduk}</div>
                <div className="p-2 flex items-center">
                  <p className="text-xs text-slate-600">Total :</p>
                  <p className="text-sm font-bold mx-2">
                    {rupiah.format(list.total)}
                  </p>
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
                    href={`/transaksi/registrasi/${list?.id}`}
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
                    <Link
                      href={`/registration/team/akun?team=${list.idProduk}&landing=regis`}
                    >
                      {show === list.id ? `Loading...` : `Back to Portal`}
                    </Link>
                  </div>
                </div>
              )}
              {list?.statusBayar === "Menunggu Pembayaran" && (
                <div className="my-2">
                  <MenungguPembayaranRegis data={list} myTelp={myTelp} />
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
    </div>
  );
};

export default RiwayatTrans;
