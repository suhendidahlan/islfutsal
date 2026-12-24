"use client";
import React, { useState, useEffect, useRef } from "react";
import { imgProduk, items, produk } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import { rupiah } from "../../intl/intl";

interface Props {
  produk: produk[];
  allItems: items[];
  imgProduk: imgProduk[];
}

export default function PriorityProductsHome({
  produk,
  allItems,
  imgProduk,
}: Props) {
  //view picture
  const [pict, setPict] = useState("");

  return (
    <div className="">
      <div className="laptop:w-[80%] tablet:grid-cols-3 laptop:grid-cols-4 my-4 mx-[18%]">
        {produk.map((data: produk, i) => {
          const items = allItems.filter((item) => item.idProduk === data.id);
          const imgP = imgProduk.filter((dt) => dt.idProduk === data.id)[0];
          const imgP2 = imgProduk.filter((dt) => dt.idProduk === data.id)[1];
          return (
            <div
              className={`text-center rounded-2xl shadow-xl bg-white my-4 py-4`}
              key={data.id}
            >
              <div className="p-2 flex justify-center">
                {data.status === "sold out" || items.length == 0 ? (
                  <div>
                    <div className="bg-slate-700 text-white text-xs rounded-lg p-1.5 italic absolute">
                      sold out
                    </div>
                    <div>
                      <Image
                        className="rounded-md opacity-50 grayscale tablet:w-[300px] laptop:w-[300px] w-[100%]"
                        src={imgP.image || "/user.jpg"}
                        alt={data.title}
                        width={160}
                        height={20}
                      />
                    </div>
                  </div>
                ) : (
                  <div>
                    {data.percentDisc == 0 ? (
                      <div>
                        <Link href={`/products/${data.id}`}>
                          {pict === data.id ? (
                            <div className="">
                              {imgP2 ? (
                                <Image
                                  className="rounded-md tablet:w-[300px] laptop:w-[300px] w-[100%]"
                                  src={imgP2.image}
                                  alt={data.title}
                                  width={160}
                                  height={200}
                                />
                              ) : (
                                <Image
                                  className="rounded-md tablet:w-[300px] laptop:w-[300px] w-[100%]"
                                  src={imgP.image}
                                  alt={data.title}
                                  width={160}
                                  height={200}
                                />
                              )}
                            </div>
                          ) : (
                            <Image
                              className="rounded-md tablet:w-[300px] laptop:w-[300px] w-[100%]"
                              src={imgP.image}
                              alt={data.title}
                              width={160}
                              height={200}
                            />
                          )}
                        </Link>
                      </div>
                    ) : (
                      <div>
                        <div className="bg-red-600 text-white text-xs absolute p-1.5 italic">
                          - {data.percentDisc} %
                        </div>
                        <Link href={`/products/${data.id}`}>
                          {pict === data.id ? (
                            <div className="">
                              {imgP2 ? (
                                <Image
                                  className="rounded-md tablet:w-[300px] laptop:w-[300px] w-[100%]"
                                  src={imgP2.image}
                                  alt={data.title}
                                  width={160}
                                  height={200}
                                />
                              ) : (
                                <Image
                                  className="rounded-md tablet:w-[300px] laptop:w-[300px] w-[100%]"
                                  src={imgP.image}
                                  alt={data.title}
                                  width={160}
                                  height={200}
                                />
                              )}
                            </div>
                          ) : (
                            <Image
                              className="rounded-md tablet:w-[300px] laptop:w-[300px] w-[100%]"
                              src={imgP.image}
                              alt={data.title}
                              width={160}
                              height={200}
                            />
                          )}
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </div>
              <div
                className={`py-1 px-2 text-[16px] font-bold ${pict === data.id ? `underline` : ``}`}
              >
                {data.status === "sold out" || items.length == 0 ? (
                  <div>{data.title}</div>
                ) : (
                  <Link
                    className="active:bg-blue-200"
                    href={`/products/${data.id}`}
                  >
                    {data.title}
                  </Link>
                )}
              </div>
              {data.percentDisc > 0 ? (
                <div className="flex justify-around laptop:justify-center items-center mb-4 py-0.5 px-2">
                  <div
                    className="text-xs font-light laptop:mx-3"
                    style={{ textDecoration: "line-through" }}
                  >
                    {rupiah.format(data.harga)}
                  </div>
                  <div className="text-sm font-normal laptop:mx-3">
                    {rupiah.format(
                      data.harga - (data.harga * data.percentDisc) / 100,
                    )}
                  </div>
                </div>
              ) : (
                <div className="">
                  {data.hargaDisc > 0 ? (
                    <div className="flex justify-around laptop:justify-center items-center mb-4 py-0.5 px-2">
                      <div
                        className="text-xs font-light text-red-500 laptop:mx-3"
                        style={{ textDecoration: "line-through" }}
                      >
                        {rupiah.format(data.harga)}
                      </div>
                      <div className="text-sm font-normal laptop:mx-3">
                        {rupiah.format(data.harga - data.hargaDisc)}
                      </div>
                    </div>
                  ) : (
                    <div className="mb-4 py-0.5 px-2 text-sm font-normal">
                      {rupiah.format(data.harga)}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
