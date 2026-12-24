import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET() {
  const kompetisi = await prisma.kompetisi.findMany({
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ kompetisi });
}
