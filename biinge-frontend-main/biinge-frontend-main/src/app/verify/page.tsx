import { RegisterContextProvider } from "@/features/auth/components/partials/RegisterContext";
import Verify from "@/features/auth/Verify";
import React, { Suspense } from "react";

const VerifyPage = () => {
  return (
    <RegisterContextProvider>
      <Suspense>
        <Verify />
      </Suspense>
    </RegisterContextProvider>
  );
};

export default VerifyPage;
