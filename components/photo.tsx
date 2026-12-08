import Image from "next/image";
import type { Photo } from "@/lib/images";

/**
 * A cropped photo that fills its frame. Give the frame its shape with
 * `className` (an aspect ratio or a fixed height).
 */
export function Frame({
  photo,
  className = "",
  sizes = "(min-width: 1024px) 33vw, 100vw",
  position = "center",
  preload = false,
  cover = false,
  alt,
}: {
  photo: Photo;
  /** Fill a positioned parent instead of sizing itself. */
  cover?: boolean;
  className?: string;
  sizes?: string;
  position?: string;
  preload?: boolean;
  alt?: string;
}) {
  return (
    <div className={`overflow-hidden ${cover ? "absolute inset-0" : "relative"} ${className}`}>
      <Image
        src={photo.src}
        alt={alt ?? photo.alt}
        fill
        sizes={sizes}
        preload={preload}
        className="object-cover"
        style={{ objectPosition: position }}
      />
    </div>
  );
}
