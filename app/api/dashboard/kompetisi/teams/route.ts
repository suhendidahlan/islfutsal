import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");

  let teams;
  let pemain;
  if (search) {
    teams = await prisma.team.findMany({
      where: { idNomorTanding: search },
    });
    pemain = await prisma.pemain.findMany({
      where: { idNomorTanding: search },
    });
  }

  return NextResponse.json({ teams, pemain });
}
