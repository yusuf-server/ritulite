"use client";

import React from "react";
import "../ritulite-home.css";
import { SiteHeader } from "@/components/global/SiteHeader";
import { SiteFooter } from "@/components/global/SiteFooter";
import { AuthCard } from "@/components/auth/AuthCard";

export default function RegisterPage() {
  return (
    <>
      <SiteHeader />
      <main className="auth-stage">
        <AuthCard initialMode="register" redirectTo="/account" />
      </main>
      <SiteFooter />
    </>
  );
}
