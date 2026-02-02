import { ReactNode } from "react";
import "@/app/globals.css";
import BrandLayoutWrapper from "@/components/brand/brand-layout-wrapper";
import { getCurrentUser } from "@/lib/auth/auth";
import { Toaster } from "react-hot-toast";

const BrandLayout = async ({ children }: { children: ReactNode }) => {
  const user = await getCurrentUser();
  return (
    <html>
      <body>
        <BrandLayoutWrapper user={user!}>
          {children}
          <Toaster />
        </BrandLayoutWrapper>
      </body>
    </html>
  );
};

export default BrandLayout;
