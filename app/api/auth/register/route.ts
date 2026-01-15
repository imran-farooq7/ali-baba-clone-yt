import { prisma } from "@/prisma/prisma";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (request: NextRequest) => {
  try {
    const data = await request.json();
    const { supabaseUserId, email, name, company, type } = data;
    if (!supabaseUserId || !email) {
      return NextResponse.json(
        { error: "Missing fields required" },
        { status: 400 }
      );
    }
    const userType = type.toUpperCase() || "BRAND";
    const validateTypes = ["BRAND", "MANFACTURER"];
    if (!validateTypes.includes(userType)) {
      return NextResponse.json({ error: "invalid user type" }, { status: 400 });
    }
    const user = await prisma.user.create({
      data: {
        id: supabaseUserId,
        name,
        email,
        company,
        type: userType,
        preferredCategories: [],
        locations: [],
        verified: false,
      },
    });
    return NextResponse.json({ succes: true }, { status: 201 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "failed to create user profile" },
      { status: 500 }
    );
  }
};
