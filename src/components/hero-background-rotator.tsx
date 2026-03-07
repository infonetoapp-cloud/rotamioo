"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

const storageKey = "rotamio.hero-index";

function pickNextIndex(length: number) {
  if (length <= 1) {
    return 0;
  }

  try {
    const lastValue = window.localStorage.getItem(storageKey);
    const lastIndex = lastValue ? Number.parseInt(lastValue, 10) : -1;
    const nextIndex = Number.isNaN(lastIndex)
      ? Math.floor(Math.random() * length)
      : (lastIndex + 1) % length;

    window.localStorage.setItem(storageKey, String(nextIndex));
    return nextIndex;
  } catch {
    return Math.floor(Math.random() * length);
  }
}

export function HeroBackgroundRotator({
  alt,
  images,
}: {
  alt: string;
  images: string[];
}) {
  const safeImages = useMemo(() => (images.length ? images : [""]), [images]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(pickNextIndex(safeImages.length));
  }, [safeImages]);

  return (
    <div className="absolute inset-0">
      {safeImages.map((image, index) => (
        <Image
          key={`${image}-${index}`}
          alt={index === activeIndex ? alt : ""}
          aria-hidden={index === activeIndex ? undefined : true}
          className={`object-cover transition-opacity duration-500 ${
            index === activeIndex ? "opacity-100" : "opacity-0"
          }`}
          fill
          priority={index === activeIndex}
          sizes="100vw"
          src={image}
        />
      ))}
    </div>
  );
}
