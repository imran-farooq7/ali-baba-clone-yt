import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/auth";
import { prisma } from "@/prisma/prisma";
import { BriefStatus } from "@/app/generated/prisma/enums";
import { success } from "zod";
export const GET = async (request: NextRequest) => {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    const briefs = await prisma.brief.findMany({
      where: {
        id: user.id,
      },
      include: {
        // proposals: {
        //     select:{id:true,status:true}
        // }
        // _count: {
        //   select: { proposals: true },
        // },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    return NextResponse.json({ success: true, data: briefs });
  } catch (error) {
    console.error("Error fetching briefs:", error);
    return NextResponse.json(
      { message: "Failed to fetch briefs" },
      { status: 500 },
    );
  }
};
export const POST = async (request: NextRequest) => {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    // verify user is brand
    if (user.type !== "BRAND") {
      return NextResponse.json(
        { message: "only brand can create briefs" },
        { status: 403 },
      );
    }
    const data = await request.json();
    //   validate require fields
    const requiredFields = [
      "title",
      "description",
      "category",
      "budget",
      "timelineDays",
      "quantity",
    ];
    for (const field of requiredFields) {
      if (!data[field]) {
        return NextResponse.json(
          { message: `${field} is required` },
          { status: 400 },
        );
      }
    }
    const brief = await prisma.brief.create({
      data: {
        title: data.title,
        description: data.description,
        category: data.category,
        budget: data.budget,
        timelineDays: data.timelineDays,
        quantity: data.quantity,
        userId: user.id,
      },
      include: {
        user: {
          select: { id: true, name: true, email: true, company: true },
        },
      },
    });
    return NextResponse.json({
      success: true,
      data: brief,
      message: "brief created successfully",
    });
  } catch (error) {
    console.error("Error creating brief:", error);
    return NextResponse.json(
      { message: "Failed to create brief" },
      { status: 500 },
    );
  }
};
