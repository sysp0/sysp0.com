import Image from "next/image";
import type { Site } from "@/lib/site";

/** The owner stands on P0 too: an orange block, with his head above its edge. */
export function Portrait({ photo, sizes, preload }: { photo: Site["me"]["photo"]; sizes: string; preload?: boolean }) {
  return (
    <div className="portrait">
      <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes={sizes} preload={preload} />
    </div>
  );
}
