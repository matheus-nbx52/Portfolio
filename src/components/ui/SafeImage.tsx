"use client";

import { useState } from "react";
import Image from "next/image";
import { Code2 } from "lucide-react";

interface SafeImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  width,
  height,
  className = "",
  priority = false,
  fallbackTitle,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-emerald-accent/10 via-cyan-accent/10 to-surface text-on-surface-variant p-6 text-center ${className}`}
      >
        <Code2 className="w-8 h-8 text-emerald-accent" aria-hidden="true" />
        <span className="font-mono text-mono-sm">{fallbackTitle ?? alt}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
