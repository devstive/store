import Navbar from "../../components/user/navbar/Navbar";
import HeroSection from "../../components/user/home/HeroSection";
import Footer from "../../components/user/footer/Footer";
import IntroAnimation from "../../components/user/intro/IntroAnimation";

function HomePage() {
  return (
    <>
    <IntroAnimation />
      <Navbar />
      <main>
        <HeroSection />
      </main>
      <Footer />
    </>
  );
}

export default HomePage;
