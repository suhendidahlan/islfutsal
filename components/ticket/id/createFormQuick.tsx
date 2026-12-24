"use client";
import { useFormState } from "react-dom";
import { storeData, storeDataQuick } from "@/components/ticket/id/actions";
import { SubmitButton } from "@/components/ticket/id/button";
import { kategoriTiket, nomorSeat } from "@prisma/client";
import { useEffect, useState } from "react";
import { rupiah } from "@/components/pageComponent/intl/intl";
import Link from "next/link";
import { redirect, useRouter } from "next/navigation";

interface Props {
  data: kategoriTiket[];
  idUser: string | undefined;
  nonUser: boolean;
}

const CreateFormQuick = ({ data, idUser, nonUser }: Props) => {
  const [state, formAction] = useFormState(storeDataQuick, null);
  //
  const [cat, setCat] = useState("");

  const [qty, setQty] = useState(1);
  function handleTambahQty() {
    if (qty < 3) {
      setQty(qty + 1);
    }
  }
  function handleKurangQty() {
    if (qty > 1) {
      setQty(qty - 1);
    } else {
      setQty(1);
    }
  }
  useEffect(() => {
    if (data.length == 1) {
      const kate = data[0];
      setCat(kate.id);
    } else {
      setCat("");
    }
  }, [data]);

  //
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("quick");
  const [submit, setSubmit] = useState("");
  const [res, setRes] = useState("");
  const [idTransAwal, setIdTransAwal] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const fetchTicket = async (url: string) => {
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          idKategori: cat,
          qty,
        }),
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setRes(data.res);
          setIdTransAwal(data.idTransAwal);
          setSubmit("");
          setLoading(false);
        });
    };
    if (submit !== "") {
      fetchTicket(`/api/tickets/id/orderNonUserQuick`);
    }
  }, [submit]);

  const router = useRouter();
  useEffect(() => {
    if (res === "success") {
      redirect(`/transaksi/tickets/payment/quick?search=${idTransAwal}`);
    }
  }, [res]);

  return (
    <div className="m-2">
      <div className="p-2">
        <form action={formAction}>
          <input
            type="text"
            name="idUser"
            className="hidden"
            defaultValue={idUser}
          />
          <input
            type="text"
            name="idPertandingan"
            className="hidden"
            defaultValue="quick"
          />
          <input
            type="text"
            name="idKategoriTiket"
            className="hidden"
            value={cat}
            readOnly
          />
          <div className="text-[12px] italic">Choose Ticket Category :</div>
          <div className="my-2">
            <div className="grid grid-cols-2 gap-2">
              {data.map((item: kategoriTiket) => (
                <div
                  onClick={() => {
                    if (data.length > 1) {
                      if (cat === item.id) {
                        setCat("");
                      } else {
                        setCat(item.id);
                      }
                    }
                  }}
                  className={`${cat === item.id ? `bg-slate-700 text-white` : ``} text-center shadow-md my-1 text-md border-[1px] border-stone-500 p-2 rounded-xl cursor-pointer`}
                  key={item.id}
                >
                  <div className="mx-1">{item.title}</div>
                  <div className="mx-1">{rupiah.format(item.harga)}</div>
                </div>
              ))}
            </div>
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.idKategoriTiket}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-around p-2 border rounded-xl">
            <p className="flex items-center p-3 text-sm">Qty:</p>
            <p
              className="active:bg-blue-200 flex items-center font-bold p-3 rounded-lg cursor-pointer"
              onClick={handleKurangQty}
            >
              -
            </p>
            <input
              type="text"
              name="jumlah"
              readOnly
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="w-1/4 text-center bg-stone-100 p-2 rounded-md font-bold"
            />
            <p
              className="active:bg-blue-200 flex items-center font-bold p-3 rounded-lg cursor-pointer"
              onClick={handleTambahQty}
            >
              +
            </p>
          </div>
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">{state?.message}</p>
          </div>
          <div className={`mb-4 pt-4 ${!idUser ? `hidden` : ``}`}>
            <SubmitButton label="upload" />
          </div>
        </form>
      </div>
      <div className={nonUser == true ? `` : `hidden`}>
        {!idUser ? (
          <div className={`mx-8`}>
            <div className="mb-4 pt-2">
              <p className="text-justify text-[14px] italic">
                Anda Belum Login Akun ISL ID. Isi email jika ingin melanjutkan
                pembelian tiket tanpa akun.
              </p>
              <input
                type="email"
                className="py-2 px-4 rounded-sm border border-gray-400 w-full my-2"
                placeholder="Email..."
                onChange={(e: any) => setEmail(e.target.value)}
              />
            </div>
            {/* <div className="mb-4 pt-2">
              <p className="p-1">Password / Kode Akses :</p>
              <input
                type="text"
                className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                placeholder="Password / Kode Akses..."
                onChange={(e: any) => setPassword(e.target.value)}
              />
              <p className="text-xs italic my-6">
                Masukan password yang sulit ditebak. Email dan password ini
                digunakan untuk mengakses ticket online anda.
              </p>
            </div> */}
            <div
              className={`${email !== "" && password !== "" && cat !== "" ? `` : `opacity-50`} shadow-md tracking-[4px] mx-8 my-4 rounded-md text-white bg-gradient-to-l from-blue-700/90 from-10% via-sky-600/75 via-30% to-indigo-500/90 to-90% flex justify-center p-2`}
              onClick={() => {
                if (email !== "" && password !== "" && cat !== "") {
                  setSubmit("submit");
                  setLoading(true);
                } else {
                  setSubmit("");
                  setLoading(false);
                }
              }}
            >
              {loading == true ? `PROCESSING...` : `BELI TICKET`}
            </div>
            <p
              className={`${res === "success" ? `text-green-500` : `text-red-500`} italic`}
            >
              {res}
            </p>
          </div>
        ) : (
          <></>
        )}
      </div>
      <div
        className={`mx-4 mb-4 my-10 ${idUser || email !== "" ? `hidden` : ``}`}
      >
        <div className={`${email !== "" ? `hidden` : ``}`}>
          <div className="text-[14px]">
            <p className="font-bold">Note :</p>
            <p className="text-justify">
              Gunakan Akun ISL ID agar transaksi anda lebih aman dan efisien.
            </p>
          </div>
          <div className="mx-8 my-4 rounded-md text-white bg-gradient-to-l from-blue-700/90 from-10% via-sky-600/75 via-30% to-indigo-500/90 to-90% flex justify-center p-2">
            <Link href={`/login`} className="tracking-[4px]">
              LOGIN / REGISTER
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateFormQuick;
