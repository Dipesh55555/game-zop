import getGames from "@/lib/services/get-games";
import getGameTypes from "@/lib/services/get-game-types";
import CategoryBar from "@/components/layouts/category-bar";
import FeaturedSection from "@/components/ui/game/featured-section";
import HomepageCategorySections from "@/components/pages/homepage-category-sections";
import HomepageListSectionUserGames from "@/components/pages/homepage-list-section-user- games";
import HomepageListSectionGames from "@/components/pages/homepage-list-section-games";

export default async function Home() {
  const games = await getGames();
  const categories = await getGameTypes({
    fetchedGames: games,
    type: "categories",
    withCount: true,
  });

  const categoryNames = Object.keys(categories);

  return (
    <>
      <p className="my-3 rounded-lg border border-border bg-background-focused px-4 py-2.5 text-sm text-foreground-muted">
        Portfolio demo · Fictional games and sample stats. Play buttons are for preview only.
      </p>
      <CategoryBar fetchedGames={games} />
      <FeaturedSection fetchedGames={games} />
      <HomepageListSectionUserGames fetchedGames={games} />

      {categoryNames.map((category, index) => (
        <>
          <HomepageCategorySections
            key={category}
            fetchedGames={games}
            category={category}
            count={(categories as Record<string, number>)[category]}
          />
        </>
      ))}
      <HomepageListSectionGames fetchedGames={games} />
    </>
  );
}
