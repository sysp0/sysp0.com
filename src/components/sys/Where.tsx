import Image from "next/image";
import type { Layer, SysMe } from "@/lib/site";

const LOGOS: Record<Layer["company"], { src: string; width: number; height: number }> = {
  "zharf-pouyan": { src: "/companies/zharf-pouyan.webp", width: 264, height: 184 },
  utravs: { src: "/companies/utravs.svg", width: 250, height: 250 },
};

/** Where a layer was built and when, with the company's own logo. */
export function Where({ layer, companies }: { layer: Layer; companies: SysMe["companies"] }) {
  const { name, about } = companies[layer.company]!;
  return (
    <div className="where">
      <Image {...LOGOS[layer.company]} alt="" />
      <p>
        <span><b><bdi>{name}</bdi></b> {about}</span>
        <span><bdi>{layer.period}</bdi>{layer.team && <bdi>{layer.team}</bdi>}{layer.badge && <strong>{layer.badge}</strong>}</span>
      </p>
    </div>
  );
}
