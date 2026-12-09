// src/components/ui/AppImage.tsx
"use client";

import { useState, useEffect } from "react";

type Props = {
  src?: string | null;
  alt?: string;
  className?: string;
  fallbackText?: string;
};

export default function AppImage({ src, alt = "Image", className = "", fallbackText = "?" }: Props) {
  const [hasError, setHasError] = useState(false);
  const storageUrl = process.env.NEXT_PUBLIC_STORAGE_URL || "http://localhost:8000/storage";

  useEffect(() => {
    setHasError(false);
  }, [src]);

  // 1. Image logic (Agar image available hai aur fail nahi hui)
  if (src && !hasError) {
    const imageUrl = src.startsWith("http") || src.startsWith("blob:") ? src : `${storageUrl}/${src}`;
    
    return (
      <img
        key={src}
        src={imageUrl}
        alt={alt}
        className={className}
        onError={() => setHasError(true)}
      />
    );
  }

  // 2. Fallback logic (Sirf text render karega, styling parent handle karega)
  return (
    <div className={className} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
      {fallbackText}
    </div>
  );
}