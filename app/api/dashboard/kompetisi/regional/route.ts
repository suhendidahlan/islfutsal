import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");

  let regional;
  if (search) {
    regional = await prisma.kategoriRegional.findMany({
      where: { idKompetisi: search },
    });
  }

  return NextResponse.json({ regional });
}
