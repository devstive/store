import Navbar from "../../components/user/navbar/Navbar";
import HeroSection from "../../components/user/home/HeroSection";
import Footer from "../../components/user/footer/Footer";
import IntroAnimation from "../../components/user/intro/IntroAnimation";
import CategoriesSection from "../../components/user/home/CategoriesSection";
import TrendingSection from "../../components/user/home/TrendingSection";
import SaleSection from "../../components/user/home/SaleSection";

function HomePage() {
  return (
    <>
    <IntroAnimation />
      <Navbar />
      <main>
        <HeroSection />
        <CategoriesSection />
        <TrendingSection />
        <SaleSection />
      </main>
      <Footer />
    </>
  );
}

export default HomePage;
