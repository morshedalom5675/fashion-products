import FeaturedCategories from "../components/section/homeSection/FeaturedCategories";
import Hero from "../components/section/homeSection/Hero";
import PromoSection from "../components/section/homeSection/PromoSection";
import TopBrands from "../components/section/homeSection/TopBrands";
import Navbar from "../components/section/navbar/Navbar";

export default function Home() {
  return (
    <div>
      <Navbar></Navbar> 
      <Hero></Hero>
      <FeaturedCategories/>
      <PromoSection />
      <TopBrands />
    </div>
  );
}
