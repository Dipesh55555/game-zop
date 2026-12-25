"use client";

import Image from "next/image";
import { useContext } from "react";
import { CarouselContext } from "./game-carousel";
import { blurDataURL } from "@/lib/constants/utils";

export default function GameInfoCarouselHero() {
  const carousel = useContext(CarouselContext);
  if (!carousel) throw new Error("Carousel Context not in scope");

  const { screens, alt } = carousel;

  return (screens as string[]).map((screen) => (
    <div className="flex-[0_0_100%]" key={screen}>
      <Image
        className="w-full rounded-md object-contain"
        src={screen}
        alt={alt ? `${alt} concept art` : "Game concept art"}
        height={540}
        width={720}
        placeholder="blur"
        blurDataURL={blurDataURL}
      />
    </div>
  ));
}
