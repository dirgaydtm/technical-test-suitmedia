import Image from "next/image";
import { useState } from "react";
import type { Idea } from "../fetch-ideas";

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" });

export function IdeaCard({ title, published_at, image }: Idea) {
  const [src, setSrc] = useState(image ?? "/logo.png");
  const isoDate = published_at.replace(" ", "T");

  return (
    <li className="overflow-hidden rounded-lg bg-white shadow-md">
      <Image
        src={src}
        alt=""
        width={600}
        height={400}
        unoptimized
        loading="lazy"
        onError={() => setSrc("/logo.png")}
        className={`aspect-3/2 w-full bg-neutral-300 ${src === image ? "object-cover" : "object-contain p-16"}`}
      />
      <div className="p-6">
        <time dateTime={isoDate} className="text-sm text-neutral-500 uppercase">
          {dateFormat.format(new Date(isoDate))}
        </time>
        <h2 className="line-clamp-3 text-lg leading-snug font-medium">
          {title}
        </h2>
      </div>
    </li>
  );
}
