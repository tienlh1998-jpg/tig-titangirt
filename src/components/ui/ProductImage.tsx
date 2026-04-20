"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
};

/**
 * Wrapper around next/image that:
 * - Shows a shimmer placeholder while loading
 * - Falls back gracefully if the image fails
 * - Supports both fill and fixed-size modes
 */
export default function ProductImage({
  src,
  alt,
  className = "",
  priority = false,
  fill = false,
  width,
  height,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
}: Props) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  const fallback =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect width='800' height='600' fill='%230a0a1a'/%3E%3Ctext x='50%25' y='50%25' fill='%23333' font-size='24' text-anchor='middle' dominant-baseline='middle'%3ENo Image%3C/text%3E%3C/svg%3E";

  const sharedProps = {
    src: error ? fallback : src,
    alt,
    priority,
    onLoad: () => setLoaded(true),
    onError: () => setError(true),
    className: `transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"} ${className}`,
  };

  return (
    <div className={`relative overflow-hidden ${!loaded ? "bg-white/5 animate-pulse" : ""}`}
      style={fill ? { width: "100%", height: "100%" } : undefined}
    >
      {fill ? (
        <Image
          {...sharedProps}
          fill
          sizes={sizes}
          style={{ objectFit: "cover" }}
        />
      ) : (
        <Image
          {...sharedProps}
          width={width ?? 800}
          height={height ?? 600}
          sizes={sizes}
          style={{ objectFit: "cover", width: "100%", height: "auto" }}
        />
      )}
    </div>
  );
}
