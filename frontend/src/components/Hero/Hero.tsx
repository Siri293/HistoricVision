import HeroTitle from "./HeroTitle";
import HeroSubtitle from "./HeroSubtitle";
import HeroButtons from "./HeroButtons";
import SearchBar from "../search/SearchBar";
import TrendingSearches from "../search/TrendingSearches";

export default function Hero() {
  return (
    <section className="pt-24 text-center">

      <HeroTitle />

      <HeroSubtitle />

      <HeroButtons />

      <SearchBar />

      <TrendingSearches />

    </section>
  );
}