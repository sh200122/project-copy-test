"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type VideoProps = {
  src: string;
  poster: string;
  label: string;
};

export function LazyVideoPlayer({ src, poster, label }: VideoProps) {
  const [isInView, setIsInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentContainer = containerRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.1, rootMargin: "1500px" },
    );

    if (currentContainer) {
      observer.observe(currentContainer);
    }

    return () => {
      if (currentContainer) {
        observer.unobserve(currentContainer);
      }
    };
  }, []);

  return (
    <div className="relative h-full w-full" ref={containerRef}>
      {isInView ? (
        <video
          src={src}
          poster={poster}
          aria-label={label}
          autoPlay
          muted
          loop
          playsInline
          className="pointer-events-none h-full w-full object-cover object-center"
        />
      ) : (
        <Image
          src={poster}
          alt=""
          fill
          className="pointer-events-none object-cover object-center"
        />
      )}
    </div>
  );
}
