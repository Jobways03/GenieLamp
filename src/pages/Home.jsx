import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import Services from "../components/Services";
import NewServices from "../components/NewServices";
import Industries from "../components/Industries";
import About from "../components/About";
import Numbers from "../components/Numbers";
import Testimonials from "../components/Testimonials";
import FeatureList from "../components/FeatureList";
import News from "../components/News";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Banner />
      <Services />
      <NewServices />
      <Industries />
      {/* <About /> */}
      <Numbers />
      <Testimonials />
      {/* <FeatureList /> */}
      <News />
      <Footer />
    </>
  );
}
