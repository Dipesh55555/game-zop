"use client";

import Link from "next/link";
import Button from "../button";
import { useContext } from "react";
import { Heart } from "lucide-react";
import Image from "next/image";
import { CarouselContext } from "./game-carousel";

type Props = {};

export default function FeaturedCarouselHero({}: Props) {
  const drawerContext = useContext(CarouselContext);
  if (!drawerContext) throw new Error("Carousel Context not in scope");

  const { screens, language } = drawerContext;

  return (
    <>
      {(screens as Game[]).map((game) => (
        <div key={game.code} className="flex-[0_0_100%] relative group">
          <div className="absolute z-10 bottom-4 left-4 flex flex-col gap-4 text-background dark:text-foreground text-shadow-dark">
            <h1 className="max-sm:text-xl text-3xl font-bold">
              {game.name[language]}
            </h1>
            <span className="w-1/2 max-sm:w-2/3 line-clamp-2 max-xs:hidden">
              {game.description[language]}
            </span>
            <div className="flex items-center gap-4">
              <Button type="button" intent="featured-play">Play Now</Button>
              <Button intent="secondary">
                <Heart className="h-4 w-4" />
                <span className="max-xs:hidden"> Add to favorites</span>
              </Button>
            </div>
          </div>
          <Link
            href={`/games/${encodeURIComponent(game.code)}`}
            aria-label={`View ${game.name[language]} details`}
            className="absolute inset-0 z-0 featured-gradient"
          />
          <FeaturedImage
            alt={game.name[language]}
            wall={game.assets.wall}
            cover={game.assets.cover}
          />
        </div>
      ))}
    </>
  );
}

type ImageProps = {
  alt: string;
  wall: string;
  cover: string;
};

const FeaturedImage = ({ alt, wall, cover }: ImageProps) => {
  return (
    <picture>
      <source
        media="(min-width: 640px)"
        srcSet={wall}
        height={375}
        width={768}
      />
      <Image
        src={cover}
        width={600}
        height={492}
        alt={alt}
        className="h-full w-full object-contain"
      />
    </picture>
  );
};
