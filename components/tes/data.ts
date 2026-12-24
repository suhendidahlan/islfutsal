import { prisma } from "@/lib/prisma";

export const getDataNilaiSupTest = async (id: string) => {
  try {
    const result = await prisma.nilaiSup.findMany({
      where: {
        namaTim: {
          startsWith: `\\_${id}`,
        },
      },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};

export const getImagesByCat = async (cat: string) => {
  try {
    const result = await prisma.produk.findMany({
      orderBy: { createdAt: "desc" },
    });
    return result;
  } catch (error) {
    throw new Error("Failed to fetch images");
  }
};
