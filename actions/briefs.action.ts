"use server";

import { prisma } from "@/prisma/prisma";

export const getBriefsByBrand = async (brandId: string) => {
  const briefs = await prisma.brief.findMany({
    where: {
      userId: brandId,
    },
    // include: {
    //   proposals: true,
    // },
    orderBy: { createdAt: "asc" },
  });
  return briefs;
};
