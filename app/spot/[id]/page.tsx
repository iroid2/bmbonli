// @ts-nocheck
"use client";

import { use } from "react";
import SpotDetailPage from "./spot-detail-page";

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  return <SpotDetailPage params={resolvedParams} />;
}
