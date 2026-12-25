"use client";

import GameCarousel from "./game-carousel";
import GameInfoCarouselHero from "./game-info-carousel-hero";
import GameInfoCarouselTracker from "./game-info-carousel-tracker";

type Props = {
  game: Game;
  language: Language;
};

export default function GameInfoCarousel({ game, language }: Props) {
  const {
    assets: { screens },
    name,
  } = game;

  return (
    <GameCarousel
      screens={screens}
      isPortrait={false}
      alt={name[language]}
      language={language}
    >
      <GameCarousel.Carousel>
        <GameInfoCarouselHero />
      </GameCarousel.Carousel>
      {screens.length > 1 && (
        <GameCarousel.Tracker>
          <GameInfoCarouselTracker />
        </GameCarousel.Tracker>
      )}
    </GameCarousel>
  );
}
