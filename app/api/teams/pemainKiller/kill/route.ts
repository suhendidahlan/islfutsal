import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  let res;
  let pemain;
  if (search) {
    const player = await prisma.pemain.findUnique({
      where: { id: search },
    });
    if (player) {
      pemain = player;
      res = "success";
    } else {
      res = "no ticket";
      pemain = {};
    }
  } else {
    res = "no search";
    pemain = {};
  }

  return NextResponse.json({ res, pemain });
}
