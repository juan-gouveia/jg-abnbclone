"use client";

import { ImageOff } from "lucide-react";
import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type PhotoProps = Omit<ImageProps, "onError">;

export const Photo = ({ alt, className = "", fill, ...imageProps }: PhotoProps) => {
  const [hasFailed, setHasFailed] = useState(false);

  if (hasFailed) {
    return (
      <span role="img" aria-label={`${alt} (photo unavailable)`} className={`grid place-content-center justify-items-center gap-2 bg-zinc-100 text-sm text-zinc-600 ${fill ? "absolute inset-0" : className}`}>
        <ImageOff className="size-6" aria-hidden="true" />
        {fill && "Photo unavailable"}
      </span>
    );
  }

  return <Image {...imageProps} alt={alt} fill={fill} className={className} onError={() => setHasFailed(true)} />;
};
