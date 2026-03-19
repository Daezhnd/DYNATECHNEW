"use client";

import dynamic from "next/dynamic";

const Location = dynamic(() => import("./Location"), {
  ssr: false,
  loading: () => (
    <div className="bg-dark-900 py-[clamp(80px,10vw,140px)] px-6 lg:px-[7vw]">
      <div
        className="w-full bg-dark-800 animate-pulse"
        style={{ height: "clamp(420px,60vh,680px)" }}
      />
    </div>
  ),
});

export default function LocationWrapper() {
  return <Location />;
}
