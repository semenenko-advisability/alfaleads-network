"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { VideoHTMLAttributes } from "react";

interface LazyVideoProps extends VideoHTMLAttributes<HTMLVideoElement> {
  src: string;
}

export const LazyVideo = ({ src, ...videoProps }: LazyVideoProps) => {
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
      preload="none"
      {...videoProps}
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
