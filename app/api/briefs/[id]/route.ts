import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/auth";
import { prisma } from "@/prisma/prisma";
export const DELETE = async (
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    const { id } = await params;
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
    if (id !== user.id) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }
    await prisma.brief.delete({
      where: { id },
    });
    return NextResponse.json({
      success: true,
      message: "Brief deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting brief:", error);
    return NextResponse.json(
      { message: "Failed to delete brief" },
      { status: 500 },
    );
  }
};
