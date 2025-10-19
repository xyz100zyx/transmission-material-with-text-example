"use client";

import dynamic from "next/dynamic";

const MainScene = dynamic(
  () => import("../../(features)/main-scene").then((res) => res.MainScene),
  { ssr: false, loading: () => <div>Loading...</div> }
);

export default function PreviewPage() {
  return (
    <main className="relative h-screen">
      <MainScene />
    </main>
  );
}
