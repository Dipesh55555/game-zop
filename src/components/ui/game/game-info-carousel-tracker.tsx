"use client";

import Image from "next/image";
import cx from "@/lib/utils/cx";
import { useContext } from "react";
import { CarouselContext } from "./game-carousel";

export default function GameInfoCarouselTracker() {
  const carousel = useContext(CarouselContext);
  if (!carousel) throw new Error("Carousel Context not in scope");

  const { screens, selectedIndex, onThumbClick } = carousel;

  return (screens as string[]).map((screen, index) => (
    <button
      key={screen}
      type="button"
      aria-label={`Show artwork ${index + 1}`}
      aria-pressed={index === selectedIndex}
      className={cx(
        "shrink-0 rounded-md opacity-55 hover:opacity-80",
        index === selectedIndex && "opacity-100"
      )}
      onClick={() => onThumbClick(index)}
    >
      <Image
        src={screen}
        alt=""
        height={60}
        width={80}
        className="aspect-[4/3] rounded-md object-cover"
      />
    </button>
  ));
}
