import Navbar from "../../components/user/navbar/Navbar";
import HeroSection from "../../components/user/home/HeroSection";
import Footer from "../../components/user/footer/Footer";

function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
      </main>
      <Footer />
    </>
  );
}

export default HomePage;
