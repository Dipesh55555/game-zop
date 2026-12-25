type SampleGame = {
  code: string;
  title: string;
  description: string;
  categories: string[];
  tags: string[];
  accent: string;
  rating: number;
  ratings: number;
  plays: number;
  withAds?: boolean;
};

const entries: SampleGame[] = [
  {
    code: "dune-courier",
    title: "Dune Courier",
    description:
      "Carry a fragile parcel across a red desert. Read the dunes, watch your battery, and reach the next station before nightfall.",
    categories: ["Featured", "Racing", "Adventure"],
    tags: ["Exploration", "Time Trial"],
    accent: "#ac4b37",
    rating: 4.8,
    ratings: 124,
    plays: 8200,
  },
  {
    code: "violet-slalom",
    title: "Violet Slalom",
    description:
      "Bank a tiny ship through glowing gates. Chain clean turns to keep your speed as the checkpoints get tighter.",
    categories: ["Featured", "Arcade", "Racing"],
    tags: ["Time Trial", "Space"],
    accent: "#633ab8",
    rating: 4.6,
    ratings: 188,
    plays: 11900,
    withAds: true,
  },
  {
    code: "tideglass",
    title: "Tideglass",
    description:
      "Chart a quiet chain of islands by sailboat. Follow the tide and trade discoveries for new routes through the shallows.",
    categories: ["Featured", "Adventure", "Strategy"],
    tags: ["Exploration", "Cozy"],
    accent: "#167c86",
    rating: 4.9,
    ratings: 97,
    plays: 6100,
  },
  {
    code: "prism-stack",
    title: "Prism Stack",
    description:
      "Build compact towers from glass shapes. Rotate each piece to line up matching faces and clear room for the next one.",
    categories: ["Puzzle", "Strategy"],
    tags: ["Logic", "High Score"],
    accent: "#5b6e29",
    rating: 4.7,
    ratings: 146,
    plays: 9800,
    withAds: true,
  },
  {
    code: "dumpling-dash",
    title: "Dumpling Dash",
    description:
      "Fold, steam, and plate orders in a tiny kitchen. Plan the next batch while the current one is cooking.",
    categories: ["Arcade", "Strategy"],
    tags: ["High Score", "Cozy"],
    accent: "#ad493d",
    rating: 4.5,
    ratings: 113,
    plays: 7600,
  },
  {
    code: "winter-meridian",
    title: "Winter Meridian",
    description:
      "Find constellations from a snowy observatory. Match field notes to the sky and trace a route by the stars.",
    categories: ["Puzzle", "Adventure"],
    tags: ["Logic", "Space"],
    accent: "#4b498c",
    rating: 4.8,
    ratings: 81,
    plays: 4400,
  },
  {
    code: "sprout-station",
    title: "Sprout Station",
    description:
      "Help a little robot tend a floating greenhouse. Connect water channels to keep the island growing through shifting weather.",
    categories: ["Puzzle", "Strategy"],
    tags: ["Logic", "Cozy"],
    accent: "#30745a",
    rating: 4.6,
    ratings: 138,
    plays: 6900,
  },
  {
    code: "parcel-skies",
    title: "Parcel Skies",
    description:
      "Pilot a delivery drone between rooftop stations. Find a clean flight path through wind tunnels and busy sky lanes.",
    categories: ["Arcade", "Racing"],
    tags: ["Time Trial", "High Score"],
    accent: "#a04775",
    rating: 4.4,
    ratings: 166,
    plays: 10300,
    withAds: true,
  },
  {
    code: "emerald-passage",
    title: "Emerald Passage",
    description:
      "Piece together a trail map and pack just enough supplies to reach the far side of a forest ravine.",
    categories: ["Adventure", "Puzzle"],
    tags: ["Exploration", "Logic"],
    accent: "#4f703d",
    rating: 4.7,
    ratings: 91,
    plays: 5200,
  },
];

export const sampleGames: Game[] = entries.map((entry) => {
  const art = `/assets/games/${entry.code}`;

  return {
    code: entry.code,
    name: { en: entry.title },
    description: { en: entry.description },
    categories: { en: entry.categories },
    tags: { en: entry.tags },
    assets: {
      cover: `${art}-cover.webp`,
      wall: `${art}-wall.webp`,
      coverTiny: `${art}-thumb.webp`,
      screens: [`${art}-detail.webp`],
    },
    colorVibrant: entry.accent,
    rating: entry.rating,
    numberOfRatings: entry.ratings,
    gamePlays: entry.plays,
    hasIntegratedAds: entry.withAds ?? false,
  };
});
