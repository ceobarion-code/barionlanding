import { useRef, useState } from "react";
import nehabarVideo from "../../../content/video.mp4";

export function NehabarPage() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);

  const handleToggleSound = async () => {
    const video = videoRef.current;

    if (!video) return;

    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);

    if (!video.paused) return;

    try {
      await video.play();
    } catch {
      // Ignore blocked play attempts; controls are not shown.
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-blue-50/20 to-white px-6 py-16 text-gray-900 md:px-12 md:py-24">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <h1 className="mb-6 text-4xl font-bold md:text-5xl">
          <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            nehabar
          </span>
        </h1>

        <h2 className="mb-10 max-w-2xl text-2xl font-medium leading-tight text-gray-600 md:text-3xl">
          пытаемся связаться с сервером, но страница еще в разработке...
        </h2>

        <div className="mb-10 w-full max-w-[450px] overflow-hidden rounded-3xl border border-gray-200 bg-white p-4 shadow-xl shadow-blue-100/40 md:p-5">
          <video
            ref={videoRef}
            src={nehabarVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="mx-auto block w-full rounded-2xl"
          />
        </div>

        <button
          type="button"
          onClick={handleToggleSound}
          className="mb-4 inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-900 shadow-sm transition-all hover:bg-gray-50"
        >
          {isMuted ? "Включить звук" : "Выключить звук"}
        </button>

        <a
          href="/#startups"
          className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-green-500 px-6 py-3 text-white transition-all hover:shadow-2xl hover:shadow-green-500/30"
        >
          Назад
        </a>
      </div>
    </main>
  );
}
