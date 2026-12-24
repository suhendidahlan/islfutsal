import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");

  let noTanding;
  let venue;
  if (search) {
    noTanding = await prisma.nomorTanding.findMany({
      where: { idRegional: search },
    });
    venue = await prisma.venue.findMany({
      where: { idRegional: search },
    });
  }

  return NextResponse.json({ noTanding, venue });
}
