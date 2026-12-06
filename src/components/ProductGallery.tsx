"use client";

import { useState } from "react";
import Image from "next/image";

interface ProductGalleryProps {
  images: string[];
  name: string;
}

// Thumbnail + Main Image gallery for the Product Details page.
export default function ProductGallery({ images, name }: ProductGalleryProps) {
  const galleryImages = images.length > 0 ? images : ["/images/jewellery/solitaire-ring.jpg"];
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex flex-col-reverse gap-4 sm:flex-row">
      {/* Vertical Thumbnails */}
      <div className="flex gap-2 sm:flex-col">
        {galleryImages.map((src, index) => (
          <button
            key={`${src}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={
              activeIndex === index
                ? "relative h-16 w-16 overflow-hidden rounded-xl border-2 border-[#6E4E37]"
                : "relative h-16 w-16 overflow-hidden rounded-xl border border-[#E8DDD0] opacity-75 hover:opacity-100"
            }
          >
            <Image
              src={src}
              alt={`${name} view ${index + 1}`}
              fill
              className="object-cover"
            />
          </button>
        ))}
      </div>

      {/* Main Large Image */}
      <div className="relative aspect-[4/4.3] flex-1 overflow-hidden rounded-2xl border border-[#E8DDD0] bg-[#F2E9DD]">
        <Image
          src={galleryImages[activeIndex]}
          alt={name}
          fill
          priority
          className="object-cover"
        />
      </div>
    </div>
  );
}
