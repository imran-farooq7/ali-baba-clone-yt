"use client";
import { createClient } from "@/lib/supabse/client/client";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

const LogoutBtn = () => {
  const router = useRouter();
  const logoutUser = async () => {
    const supabase = createClient();
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.log("supabase error logout", error.message);
      return;
    }
    router.refresh();
  };

  return (
    <button
      onClick={logoutUser}
      className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
    >
      <LogOut className="h-4 w-4" />
      <span className="text-sm">Sign out</span>
    </button>
  );
};

export default LogoutBtn;
