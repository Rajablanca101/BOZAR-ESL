"use client";
import { lazy, Suspense } from "react";

const Dictionary = lazy(() => import("./components/Dictionary"));

export default function Home() {
  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <Suspense fallback={null}>
        <Dictionary />
      </Suspense>
    </>
  );
}
