"use client";

import { useAuth } from "@/lib/context/AuthContext";
import { useRouter } from "next/navigation";
import { ShieldAlert } from "lucide-react";

interface RequireKycProps {
  children: React.ReactNode;
  fallback?: "hide" | "alert" | "redirect";
}


export default function RequireKyc({ children, fallback = "alert" }: RequireKycProps) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  if (isLoading) return null;

  // Admins bypass KYC for most things, but typically this is for Tenant/Owner
  if (user?.role === "Admin") return <>{children}</>;

  const isApproved = user?.kyc_status === "approved";

  if (isApproved) {
    return <>{children}</>;
  }

  if (fallback === "hide") {
    return null;
  }

  if (fallback === "redirect") {
    // Only redirect if we are in the browser
    if (typeof window !== "undefined") {
      router.push("/dashboard/kyc");
    }
    return null;
  }

  // "alert" fallback (Default for wrapping buttons/sections)
  return (
    <div className="kyc-locked-state" role="status">
      <div className="kyc-locked-icon">
        <ShieldAlert size={22} />
      </div>
      <div>
        <h4 className="kyc-locked-title">KYC approval required</h4>
        <p className="kyc-locked-copy">
          Complete identity verification and wait for approval before generating an invoice.
        </p>
      </div>
      <button
        type="button"
        onClick={() => router.push("/dashboard/kyc")}
        className="kyc-locked-action"
      >
        <ShieldAlert size={15} />
        Go to KYC Verification
      </button>
    </div>
  );
}
