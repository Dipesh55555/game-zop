type Game = {
  code: string;
  name: LanguageBasedData;
  description: LanguageBasedData;
  assets: {
    cover: string;
    wall: string;
    screens: string[];
    coverTiny: string;
  };
  categories: LanguageBasedDataList;
  tags: LanguageBasedDataList;
  colorVibrant: string;
  rating: number;
  numberOfRatings: number;
  gamePlays: number;
  hasIntegratedAds: boolean;
};
