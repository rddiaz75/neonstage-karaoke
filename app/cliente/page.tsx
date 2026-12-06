import { Suspense } from "react";
import { ClientView } from "@/components/ClientView";

export default function ClientePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-dark-surface" />}>
      <ClientView />
    </Suspense>
  );
}
