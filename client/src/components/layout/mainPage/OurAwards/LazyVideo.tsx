"use client";
import { useEffect, useMemo, useRef, useState } from "react";

export const LazyVideo = ({
  src,
  className,
  poster,
}: {
  src: string;
  className?: string;
  poster?: string;
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  const supportWebM = useMemo(() => {
    if (typeof document === "undefined") return false; // SSR safeguard
    const elem = document.createElement("video");
    return (
      elem.canPlayType('video/webm; codecs="vp9"') !== "" ||
      elem.canPlayType('video/webm; codecs="vp8, vorbis"') !== ""
    );
  }, []);

  useEffect(() => {
    if (!videoRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: "400px 0px", threshold: 0 }
    );

    observer.observe(videoRef.current);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (shouldLoad && videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {
        // ignore for iOS Safari
      });
    }
  }, [shouldLoad]);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      className={className}
      preload="none"
      poster={poster}
    >
      {shouldLoad && (
        <>
          {src.endsWith(".webm") ? (
            supportWebM ? (
              <>
                <source src={src} type="video/webm" />
                <source src={src.replace(/\.webm$/, ".mp4")} type="video/mp4" />
              </>
            ) : (
              <source src={src.replace(/\.webm$/, ".mp4")} type="video/mp4" />
            )
          ) : (
            <source src={src} type={`video/${src.split(".").pop()}`} />
          )}
        </>
      )}
    </video>
  );
};
