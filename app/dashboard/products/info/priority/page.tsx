import React from "react";
import Image from "next/image";
import Link from "next/link";
import { aboutus, gambar } from "@prisma/client";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { BiEditAlt } from "react-icons/bi";
import { getDataInfoPriority } from "@/components/dashboard/products/info/data";
import { DeleteButtonInfo } from "@/components/dashboard/products/info/button";

export const dynamic = "force-dynamic";

const CompetitionPage = async () => {
  const term: string = "product";
  const termOrder = await getDataInfoPriority(term);

  return (
    <div className="">
      <ScrollToTop />
      <div className="laptop:mb-10 my-4">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            Priority Product
          </div>
          <Link
            href={`/dashboard/products/info/create?kategori=priority&title=product&link=priority`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex bg-stone-100 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[70%] px-2 laptop:px-4">Isi</div>
          <div className="flex items-center justify-between w-[20%] px-2">
            Action
          </div>
        </div>
        <div className="my-4 laptop:mx-20">
          {termOrder.map((item: aboutus, no: any) => (
            <div
              className="flex even:bg-stone-100 text-sm items-center p-1 w-full"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[70%] px-2 laptop:px-4">
                <div className="font-bold my-2">{item.subTitle}</div>
                <div className="">
                  <p dangerouslySetInnerHTML={{ __html: item.isi }}></p>
                </div>
              </div>
              <div className="flex items-center justify-between w-[20%] px-2">
                <Link
                  href={`/dashboard/products/info/edit?id=${item.id}&link=priority`}
                  className="text-sm w-full hover:bg-gray-100 text-center mx-1 flex justify-center"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonInfo id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
