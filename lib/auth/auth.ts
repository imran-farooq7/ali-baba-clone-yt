import { prisma } from "@/prisma/prisma";
import { createClient } from "../supabse/server";

export const getCurrentUser = async () => {
  try {
    const supabase = await createClient();
    const {
      data: { user: supabaseUser },
      error,
    } = await supabase.auth.getUser();
    if (error) {
      throw error;
    }
    if (!supabaseUser) {
      console.warn("No supabase user found please log in first");
      return null;
    }
    const metaData = supabaseUser.user_metadata || {};
    const userType = metaData.user_type?.toUpperCase() || "BRAND";
    const validateTypes = ["BRAND", "MANUFACTURER"];
    const type = validateTypes.includes(userType) ? userType : "BRAND";
    let dbUser = await prisma.user.findUnique({
      where: {
        id: supabaseUser.id,
      },
    });
    if (!dbUser) {
      dbUser = await prisma.user.create({
        data: {
          id: supabaseUser.id,
          email: supabaseUser.email!,
          name: metaData.name || supabaseUser.email?.split("@")[0] || "User",
          type: type,
          company: metaData.company || null,
          avatar: metaData.avatar_url || metaData.avatar || null,
          preferredCategories: [],
          capabilties: [],
          certifications: [],
          locations: [],
          industires: [],
          verified: false,
        },
      });
    }
    return dbUser;
  } catch (error) {
    console.log(error);
  }
};
