"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import CreateForm from "@/components/ticket/id/createForm";
import {
  hariKe,
  kategoriRegional,
  kategoriTiket,
  ketentuanTiket,
  nomorTanding,
  pertandingan,
} from "@prisma/client";
import Navbar from "@/components/pageComponent/navbar/page";
import { TfiClose } from "react-icons/tfi";
import { useSearchParams } from "next/navigation";
import CreateFormQuick from "@/components/ticket/id/createFormQuick";

const CompetitionPage = () => {
  const params = useSearchParams();
  const search = params.get("search");
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;

  const [competition, setCompetition] = useState("");
  const [regional, setRegional] = useState<kategoriRegional>();
  const [day, setDay] = useState<hariKe>();
  const [ketentuanTiket, setKetentuanTiket] = useState<ketentuanTiket[]>([]);
  const [ticketCat, setTicketCat] = useState<kategoriTiket[]>([]);
  const [venueTiket, setVenueTiket] = useState("");

  const [nonUserIsActive, setNonUserIsActive] = useState(true);

  const [viewSize, setViewSize] = useState("");

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSession(data.session);
        setCompetition(data.competition);
        setRegional(data.regional);
        setDay(data.day);
        setKetentuanTiket(data.ketentuanTiket);
        setTicketCat(data.ticketCat);
        setVenueTiket(data.venue);
        setNonUserIsActive(data.nonUserIsActive);
      });
  };

  useEffect(() => {
    fetching(`/api/tickets/quick?id=${search}`);
  }, []);

  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="laptop:w-[75%] laptop:mx-4">
        <div className="mt-4">
          <div className="w-full">
            <Image
              src={regional?.poster || "/kosong.png"}
              alt="gambar"
              width={300}
              height={300}
              className="w-full"
            />
          </div>
        </div>
        <div className="">
          <div className="">
            <div className="m-4">
              <p className="font-bold text-2xl">{competition}</p>
              <p className="text-[16px]">{regional?.title}</p>
            </div>
            <div className="bg-stone-100 flex justify-center items-center text-center my-2 border-y border-stone-400 py-3">
              <div className="mx-2">Quick Ticket On The Spot (OTS)</div>
            </div>
            <div className="text-center font-bold p-2">
              <p className="">{day?.title}</p>
            </div>
          </div>
          <div className="">
            {ticketCat.length > 0 ? (
              <CreateFormQuick
                data={ticketCat}
                idUser={session?.user.id}
                nonUser={nonUserIsActive}
              />
            ) : (
              <div className="text-center my-8 text-red-500 italic">
                Ticket Tidak Tersedia
              </div>
            )}
          </div>
          {/* <div className="mx-4 mb-4">
            <div className="text-[14px]">
              <p className="font-bold">Note :</p>
              <p className="text-justify">
                Untuk melakukan pemblian ticket, anda harus memiliki akun ISL
                ID. Silahkan login akun jika sudah punya atau lakukan registrasi
                akun jika belum memikinya.
              </p>
            </div>
            <div className="mx-8 my-4 rounded-md text-white bg-gradient-to-l from-blue-700/90 from-10% via-sky-600/75 via-30% to-indigo-500/90 to-90% flex justify-center p-2">
              <Link href={`/login`} className="tracking-[4px]">
                LOGIN / REGISTER
              </Link>
            </div>
          </div> */}
        </div>
        {ticketCat.length > 0 ? (
          <div className="my-10">
            <div className="text-center bg-stone-100 text-xl p-3 tracking-[1px]">
              VENUE
            </div>
            <div className="cursor-pointer" onClick={() => setViewSize("see")}>
              <Image
                src={venueTiket || "kosong.png"}
                alt="gambar"
                width={300}
                height={300}
                className="w-full"
              />
            </div>
          </div>
        ) : (
          <></>
        )}

        <div className="m-2">
          {ketentuanTiket.map((item: ketentuanTiket) => (
            <div className="" key={item.id}>
              <div className="font-bold p-2 text-md bg-stone-100">
                {item.title}
              </div>
              <div className="m-2 text-[13px] text-justify">
                <p dangerouslySetInnerHTML={{ __html: item.isi }}></p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div
        className={`${
          viewSize !== ""
            ? `top-0 ease-out opacity-100`
            : `left-[-100%] ease-out opacity-0`
        } bg-stone-500/90 fixed w-screen laptop:w-[100%] h-screen z-50 duration-300 delay-300`}
      >
        <div className="laptop:mx-[30%]">
          <div className="flex justify-start mx-4 my-5">
            <button
              onClick={() => {
                setViewSize("");
              }}
              className="active:bg-blue-200 font-bold text-white rounded-md cursor-pointer"
            >
              <TfiClose size={30} />
            </button>
          </div>
          <div className="mt-[80px] laptop:my-[10%]">
            <div>
              <div className="">
                <div className="flex justify-center">
                  <Image
                    src={venueTiket || "/kosong.png"}
                    alt="gambar"
                    width={330}
                    height={330}
                    className="w-[100%]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
