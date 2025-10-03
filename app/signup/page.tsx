import { SignUpPrompt } from "@/components/auth/SignUpPrompt";
import React from "react";

export default function page() {
  return (
    <div className="flex flex-col items-center justify-center   py-2">
      <h1 className="bg-blue-500"></h1>
      <SignUpPrompt />
    </div>
  );
}
