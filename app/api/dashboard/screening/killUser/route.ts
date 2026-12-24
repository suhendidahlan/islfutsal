import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");
  let res;
  if (query) {
    //del pemain
    const pemains = await prisma.pemain.findMany({
      where: { idRegional: query },
    });
    if (pemains.length > 0) {
      pemains.map(async (dt) => {
        const newId = Math.random().toString(32).slice(6);
        try {
          await prisma.pemain.update({
            data: {
              idUser: newId,
            },
            where: {
              id: dt.id,
            },
          });
        } catch (error) {
          res = "failed";
        }
      });
    }
    res = "success";
  }

  return NextResponse.json({
    res,
  });
}
