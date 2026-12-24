import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { User } from "@prisma/client";

const kosong: User = {
  id: "",
  name: "",
  email: "",
  emailVerified: new Date(),
  image: "/user.jpg",
  keyImage: "/user.jpg",
  isActive: false,
  password: "",
  role: "",
  diskon: 0,
  kredit: 0,
  poin: 0,
  telp: "",
  alamat: "",
  log: 0,
};

export async function GET() {
  const session = await auth();

  let user;
  if (session) {
    const usr = await prisma.user.findUnique({
      where: { id: session.user.id },
    });
    user = usr;
  } else {
    user = kosong;
  }
  const gambar = await prisma.gambar.findMany({
    where: { kategori: "register" },
  });

  return NextResponse.json({ user, gambar });
}
