import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");

  let babak;
  if (search) {
    babak = await prisma.babak.findMany({
      where: { idNomorTanding: search },
    });
  }

  return NextResponse.json({ babak });
}
