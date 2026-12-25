import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useSyncExternalStore } from "react";
import { EmblaPluginType, EmblaOptionsType } from "embla-carousel";

type Props = {
  isPortrait: boolean;
  heroOptions?: EmblaOptionsType;
  trackerOptions?: EmblaOptionsType;
  plugins?: EmblaPluginType[];
};

const getServerIndex = () => 0;

export default function useGameCarousel({
  isPortrait,
  heroOptions,
  trackerOptions,
  plugins,
}: Props) {
  const [heroRef, heroAPI] = useEmblaCarousel(heroOptions, plugins);

  const [trackerRef, trackerAPI] = useEmblaCarousel({
    axis: isPortrait ? "y" : "x",
    ...trackerOptions,
  });

  const onThumbClick = useCallback(
    (index: number) => {
      if (!heroAPI || !trackerAPI) return;

      heroAPI.scrollTo(index);
    },
    [heroAPI, trackerAPI]
  );

  const subscribe = useCallback((onChange: () => void) => {
    if (!heroAPI) return () => {};

    heroAPI.on("select", onChange).on("reInit", onChange);
    return () => {
      heroAPI.off("select", onChange).off("reInit", onChange);
    };
  }, [heroAPI]);

  const getIndex = useCallback(() => heroAPI?.selectedScrollSnap() ?? 0, [heroAPI]);
  const selectedIndex = useSyncExternalStore(subscribe, getIndex, getServerIndex);

  useEffect(() => {
    trackerAPI?.scrollTo(selectedIndex);
  }, [selectedIndex, trackerAPI]);

  return {
    selectedIndex,
    onThumbClick,
    trackerRef,
    heroRef,
  };
}
