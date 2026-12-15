"use client";

import dynamic from "next/dynamic";

// Lazy-load AudioVisualizer - it's a fixed button that doesn't need to be interactive immediately
const AudioVisualizer = dynamic(() => import("@/components/layout/AudioVisualizer"), {
  ssr: false,
  loading: () => null,
});

export default function LazyAudioVisualizer() {
  return <AudioVisualizer />;
}