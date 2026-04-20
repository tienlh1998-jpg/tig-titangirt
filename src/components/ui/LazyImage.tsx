"use client";

import { useState, useRef, useEffect } from "react";

type Props = {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
};

/**
 * Lazy-loads a background-image div using IntersectionObserver.
 * Shows a shimmer placeholder until the image is in view and loaded.
 */
export function LazyBgImage({ src, alt, className = "", style }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const img = new Image();
    img.src = src;
    img.onload = () => setLoaded(true);
  }, [inView, src]);

  return (
    <div
      ref={ref}
      role="img"
      aria-label={alt}
      className={`transition-opacity duration-500 ${
        loaded ? "opacity-100" : "opacity-0"
      } ${className}`}
      style={{
        backgroundImage: inView ? `url(${src})` : undefined,
        ...style,
      }}
    >
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-white/5" aria-hidden="true" />
      )}
    </div>
  );
}
