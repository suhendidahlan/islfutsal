import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search") || "";
  const session = await auth();

  const produk = await prisma.produk.findUnique({
    where: { id: query },
  });
  const sizeList = await prisma.size.findMany({
    where: { idTipeSize: produk?.idTipeSize },
  });
  const items = await prisma.items.findMany({
    where: { idProduk: query, isActive: true, idCheckout: "", idTrans: "" },
  });
  const tipeSize = await prisma.tipeSize.findUnique({
    where: { id: produk?.idTipeSize },
  });
  const imgProduk = await prisma.imgProduk.findMany();
  // const term = await prisma.aboutus.findMany({
  //   where: { kategori: "order", title: "term" },
  // });

  const allItems = await prisma.items.findMany({
    where: { isActive: true, idCheckout: "", idTrans: "", idCart: "" },
  });
  const allProducts = await prisma.produk.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "desc" },
  });
  const newArivals = [];
  const prd = allProducts
    .filter((item) => item.idJenisProduk === produk?.idJenisProduk)
    .slice(0, 4);
  newArivals.push(...prd);

  return NextResponse.json({
    session,
    produk,
    sizeList,
    items,
    tipeSize,
    imgProduk,
    allItems,
    newArivals,
  });
}
