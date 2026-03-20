import Navbar from "../components/Navbar/Navbar";
import Hero from "./Hero/Hero";
import Bio from "./Bio/Bio";
import Expertise from "./Expertise/Expertise";
import About from "./About/About";
import Media from "./Media/Media";
import Contact from "./Contact/Contact";
import Footer from "./Footer/Footer";


const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Bio />
      <About />
      <Expertise />
      <Media />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;
 