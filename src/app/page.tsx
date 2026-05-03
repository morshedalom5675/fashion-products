import Footer from "../components/section/footer/Footer";
import FAQ from "../components/section/homeSection/FAQ";
import FeaturedCategories from "../components/section/homeSection/FeaturedCategories";
import Hero from "../components/section/homeSection/Hero";
import OfferSection from "../components/section/homeSection/OfferSection";
import PromoSection from "../components/section/homeSection/PromoSection";
import Testimonials from "../components/section/homeSection/Testimonials";
import TopBrands from "../components/section/homeSection/TopBrands";
import TopProducts from "../components/section/homeSection/TopProducts";
import Navbar from "../components/section/navbar/Navbar";

export default function Home() {
  return (
    <div>
      <Navbar></Navbar> 
      <Hero></Hero>
      <TopProducts/>
      <FeaturedCategories/>
      <PromoSection />
      <TopBrands />
      <FAQ/>
      <Testimonials />
      <OfferSection/>
      <Footer/>
    </div>
  );
}
