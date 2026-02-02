import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/auth";
import { prisma } from "@/prisma/prisma";
export const PATCH = async (
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    const { id } = await params;
    const body = await req.json();
    const brief = await prisma.brief.findUnique({
      where: {
        id,
      },
      include: {
        user: true,
      },
    });
    if (!brief) {
      return NextResponse.json({ message: "Brief not found" }, { status: 404 });
    }
    if (brief.userId !== user.id) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }
    const updatedBrief = await prisma.brief.update({
      where: { id },
      data: { status: body.status },
    });
    return NextResponse.json({
      success: true,
      message: "Brief status updated",
    });
  } catch (error) {
    console.error("Error updating brief status:", error);
    return NextResponse.json(
      { message: "Failed to update brief status" },
      { status: 500 },
    );
  }
};
